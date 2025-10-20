import { MinesweeperLogsModel } from '@/models/games/minesweeper-log.model';
import { getConfigs } from '@/api/services/config.service';
import { createError } from '@/utils/createError';
import { getUsers } from '@/api/services/user.service';
import {
	CreateMinesweeperGameDto,
	FinishMinesweeperGameDto,
	RevealCellDto
} from '@/api/dto/games/minesweeper.dto';
import { createBalanceOperation } from '@/api/services/balance.service';

const maskField = (
	field: string[][],
	revealed: boolean[][]
): (string | number)[][] => {
	return field.map((row, y) =>
		row.map((cell, x) => {
			if (!revealed[y][x]) return '';
			if (cell === '0') return 0;
			return cell;
		})
	);
};
export const getHistory = async (userId: string) => {
	return MinesweeperLogsModel.findAll({
		where: { user_id: userId }
	});
};

export const getGameById = async (id: string) => {
	const game = await MinesweeperLogsModel.findByPk(id);
	if (!game) throw createError('Game not found');
	return game;
};

export const createGame = async (dto: CreateMinesweeperGameDto) => {
	const [columnsConfig, rowsConfig, user] = await Promise.all([
		await getConfigs({ name: 'minesweeper_columns' }),
		await getConfigs({ name: 'minesweeper_rows' }),
		await getUsers({ id: dto.user_id })
	]);

	if (!user) throw createError('User not found');

	const columns = columnsConfig?.value ?? 8;
	const rows = rowsConfig?.value ?? 10;
	const mines = dto.mines || 5;

	const field = generateField(columns, rows, mines);

	const revealed = Array.from({ length: rows }, () =>
		Array.from({ length: columns }, () => false)
	);

	const startDate = new Date();

	const game = await MinesweeperLogsModel.create({
		user_id: user.id,
		width: columns,
		height: rows,
		mines: dto.mines,
		field,
		revealed,
		start: startDate
	});

	return {
		...game.toJSON(),
		field: maskField(field, revealed)
	};
};

export const revealCell = async (dto: RevealCellDto) => {
	const game = await MinesweeperLogsModel.findOne({
		where: { game_id: dto.game_id }
	});
	if (!game) throw createError('Game not found');
	if (game.is_finished) throw createError('Game already finished');

	const user = await getUsers({ id: game.user_id });

	const [multiplicatorCfg, winPointsCfg, losePointsCfg] = await Promise.all([
		getConfigs({ name: 'multiplicator' }),
		getConfigs({ name: 'win_points' }),
		getConfigs({ name: 'lose_points' })
	]);

	const multiplicator = multiplicatorCfg?.value ?? 10;
	const winPoints = winPointsCfg?.value ?? 10000;
	const losePoints = losePointsCfg?.value ?? 3000;

	const { row, column } = dto;
	const field = game.field;
	const revealed = JSON.parse(JSON.stringify(game.revealed)) as boolean[][];

	if (
		!field ||
		!revealed ||
		!field[row] ||
		!revealed[row] ||
		row < 0 ||
		row >= field.length ||
		column < 0 ||
		column >= field[0].length
	) {
		throw createError('Invalid field or coordinates');
	}

	// ===== Проигрыш =====
	if (field[row][column] === 'M') {
		const updatedRevealed = field.map(r => r.map(() => true));
		const gamePoints = BigInt(game.points || 0);
		const totalScore = gamePoints + BigInt(losePoints);

		await game.update({
			is_finished: true,
			is_win: false,
			is_lose: true,
			end: new Date(),
			revealed: updatedRevealed,
			points: totalScore
		});

		await createBalanceOperation({
			user_id: user.id,
			transaction: totalScore.toString(),
			transaction_comment: 'Начисление очков за проигрыш в игре "Сапер"',
			operation: 'add'
		});

		return serializeBigInt({
			...game.toJSON(),
			field: maskField(field, updatedRevealed)
		});
	}

	// ===== Открытие ячеек =====
	const newlyOpened = floodReveal(field, revealed, column, row);
	const gainFromOpen = newlyOpened * multiplicator * (game.mines ?? 5);

	const points = game.points && game.points + BigInt(gainFromOpen);
	await game.update({ points });

	const isWin = checkWin(field, revealed);

	// ===== Победа =====
	if (isWin) {
		const updatedRevealed = field.map(r => r.map(() => true));

		const gamePoints = BigInt(game.points || 0);
		const totalScore = gamePoints + BigInt(winPoints);

		await game.update({
			is_finished: true,
			is_win: true,
			is_lose: false,
			end: new Date(),
			revealed: updatedRevealed,
			points: totalScore
		});

		await createBalanceOperation({
			user_id: user.id,
			transaction: totalScore.toString(),
			transaction_comment: 'Начисление очков за проигрыш в игре "Сапер"',
			operation: 'add'
		});

		return serializeBigInt({
			...game.toJSON(),
			field: maskField(field, updatedRevealed)
		});
	}

	// ===== Продолжение игры =====
	await game.update({
		revealed,
		points: game.points,
		is_finished: false
	});

	return serializeBigInt({
		...game.toJSON(),
		field: maskField(field, revealed)
	});
};

export const finishGame = async (dto: FinishMinesweeperGameDto) => {
	const game = await MinesweeperLogsModel.findOne({
		where: { game_id: dto.game_id }
	});
	if (!game) throw createError('Game not found');
	if (game.is_finished) return game;

	const end = new Date();
	const isWin = checkWin(game.field, game.revealed);

	const [winPointsCfg, losePointsCfg] = await Promise.all([
		getConfigs({ name: 'win_points' }),
		getConfigs({ name: 'lose_points' })
	]);

	const winPoints = winPointsCfg?.value ?? 10000;
	const losePoints = losePointsCfg?.value ?? 3000;

	const points =
		BigInt(game.points || 0) + BigInt(isWin ? winPoints : losePoints);

	await game.update({
		is_finished: true,
		end,
		is_win: isWin,
		is_lose: !isWin,
		points
	});

	await createBalanceOperation({
		user_id: game.user_id,
		transaction: points.toString(),
		transaction_comment: isWin
			? 'Начисление очков за победу в игре "Сапер"'
			: 'Начисление очков за завершение игры "Сапер"',
		operation: 'add'
	});

	return serializeBigInt({
		...game.toJSON(),
		field: maskField(game.field, game.revealed)
	});
};

const generateField = (
	width: number,
	height: number,
	mines: number
): string[][] => {
	const totalCells = width * height;
	const field: string[][] = Array.from({ length: height }, () =>
		Array.from({ length: width }, () => '0')
	);

	const positions = Array.from({ length: totalCells }, (_, i) => i);
	for (let i = 0; i < mines; i++) {
		const idx = Math.floor(Math.random() * positions.length);
		const pos = positions.splice(idx, 1)[0];
		const row = Math.floor(pos / width);
		const col = pos % width;
		field[row][col] = 'M';
	}

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			if (field[y][x] === 'M') continue;
			field[y][x] = countMinesAround(field, x, y).toString();
		}
	}

	return field;
};

const countMinesAround = (field: string[][], x: number, y: number): number => {
	const dirs = [-1, 0, 1];
	let count = 0;

	for (const dx of dirs) {
		for (const dy of dirs) {
			if (dx === 0 && dy === 0) continue;
			const nx = x + dx;
			const ny = y + dy;
			if (
				ny >= 0 &&
				ny < field.length &&
				nx >= 0 &&
				nx < field[0].length &&
				field[ny][nx] === 'M'
			) {
				count++;
			}
		}
	}

	return count;
};

const floodReveal = (
	field: string[][],
	revealed: boolean[][],
	x: number,
	y: number
): number => {
	const stack = [[x, y]];
	const height = field.length;
	const width = field[0].length;
	let newlyRevealed = 0;

	while (stack.length > 0) {
		const [cx, cy] = stack.pop()!;
		if (cx < 0 || cy < 0 || cx >= width || cy >= height || revealed[cy][cx]) {
			continue;
		}

		revealed[cy][cx] = true;
		if (field[cy][cx] !== 'M') newlyRevealed++;

		if (field[cy][cx] === '0') {
			for (let dx = -1; dx <= 1; dx++) {
				for (let dy = -1; dy <= 1; dy++) {
					if (dx !== 0 || dy !== 0) {
						stack.push([cx + dx, cy + dy]);
					}
				}
			}
		}
	}

	return newlyRevealed;
};

const checkWin = (field: string[][], revealed: boolean[][]): boolean => {
	for (let y = 0; y < field.length; y++) {
		for (let x = 0; x < field[0].length; x++) {
			if (field[y][x] !== 'M' && !revealed[y][x]) {
				return false;
			}
		}
	}
	return true;
};

const serializeBigInt = (obj: unknown): unknown => {
	if (Array.isArray(obj)) {
		return obj.map(item => serializeBigInt(item));
	} else if (obj !== null && typeof obj === 'object') {
		return Object.fromEntries(
			Object.entries(obj).map(([key, val]) => [key, serializeBigInt(val)])
		);
	} else if (typeof obj === 'bigint') {
		return obj.toString(); // ✅ правильно: obj, не value
	}
	return obj;
};
