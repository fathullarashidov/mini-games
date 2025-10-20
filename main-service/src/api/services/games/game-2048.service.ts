import { createError } from '@/utils/createError';
import {
	Game2048LogsCreationAttributes,
	Game2048LogsModel
} from '@/models/games/game-2048-log.model';
import {
	FinishGameDto,
	MoveDto,
	StartNewGameDto
} from '@/api/dto/games/game-2048.dto';
import { getUsers } from '@/api/services/user.service';
import { getConfigs } from '@/api/services/config.service';
import { createBalanceOperation } from '@/api/services/balance.service';
import { stringifyBigInts } from '@/utils/stringifyBigInts';

export const startGame = async (dto: StartNewGameDto) => {
	const [columnsConfig, rowsConfig, user] = await Promise.all([
		getConfigs({ name: 'game2048_columns' }),
		getConfigs({ name: 'game2048_rows' }),
		getUsers({ id: dto.user_id })
	]);
	if (!user || dto.user_id <= 0) {
		throw createError('Пользователь не найден', 404);
	}
	if (!columnsConfig || !rowsConfig) {
		throw createError('Настройки игры 2048 не найдены', 404);
	}
	const columns = columnsConfig.value;
	const rows = rowsConfig.value;

	let board = generateEmptyBoard(rows, columns);
	board = addRandomTile(board);
	board = addRandomTile(board);
	const visible_board = generateVisibleBoard(board);

	const payload: Game2048LogsCreationAttributes = {
		user_id: dto.user_id,
		start: new Date(),
		board,
		visible_board
	};

	return await Game2048LogsModel.create(payload);
};

export const makeMove = async (dto: MoveDto) => {
	const game = await Game2048LogsModel.findOne({
		where: { game_id: dto.game_id }
	});
	if (!game) throw createError('Игра не найдена', 404);
	if (game.is_finished) {
		throw createError('Игра уже завершена', 400);
	}

	const { board, score: addScore } = move(game.board, dto.direction);
	const newBoard = addRandomTile(board);

	const isGameOver = !['left', 'right', 'up', 'down'].some(dir => {
		const { board: testBoard } = move(
			JSON.parse(JSON.stringify(newBoard)),
			dir as any
		);
		return JSON.stringify(testBoard) !== JSON.stringify(newBoard);
	});

	const points = BigInt(game.points || 0) + BigInt(addScore);

	const updatedGame = await game.update({
		board: newBoard,
		visible_board: generateVisibleBoard(newBoard),
		points,
		is_finished: isGameOver
	});

	if (isGameOver) {
		const duration =
			(new Date().getTime() - new Date(game.createdAt).getTime()) / 1000;

		const scoreRatio = await getConfigs({ name: 'score_ratio' });
		const isWin = game.board.flat().includes(2048);
		const newPoints = BigInt(game.points || 0) + BigInt(addScore);
		const finalScore = BigInt(newPoints) * BigInt(scoreRatio?.value || 100);

		const updatedBalance = await createBalanceOperation({
			user_id: game.user_id,
			transaction: finalScore.toString(),
			transaction_comment: 'Начисление очков за проигрыш в игре "2048"',
			operation: 'add'
		});

		const gameLog = await game.update({
			points,
			duration: Math.floor(duration),
			is_win: isWin,
			is_lose: !isWin,
			is_finished: true,
			end: new Date()
		});

		return stringifyBigInts({ ...gameLog.toJSON(), updatedBalance });
	}

	return stringifyBigInts(updatedGame.toJSON());
};

export const finishGame = async (dto: FinishGameDto) => {
	const game = await Game2048LogsModel.findOne({
		where: { game_id: dto.game_id }
	});
	if (!game || game.is_finished) return game;

	game.is_finished = true;
	await game.save();

	const duration =
		(new Date().getTime() - new Date(game.createdAt).getTime()) / 1000; // todo NaN

	const scoreRatio = await getConfigs({ name: 'score_ratio' });

	const isWin = game.board.flat().includes(2048);

	const score = BigInt(game.points || 0) * BigInt(scoreRatio?.value || 100);

	const [balanceLog, gameLog] = await Promise.all([
		createBalanceOperation({
			user_id: game.user_id,
			transaction: score.toString(),
			transaction_comment: 'Начисление очков за проигрыш в игре "2048"',
			operation: 'add'
		}),
		await game.update({
			points: score,
			duration: 10,
			is_win: isWin,
			is_lose: !isWin,
			is_finished: true,
			end: new Date()
		})
	]);

	return stringifyBigInts({ ...gameLog.toJSON(), balanceLog });
};

export const getHistory = (user_id: string) => {
	return Game2048LogsModel.findAll({
		where: { user_id }
	});
};

const slide = (row: number[]): { newRow: number[]; score: number } => {
	const filtered = row.filter(n => n !== 0);
	const result: number[] = [];
	let score = 0;

	for (let i = 0; i < filtered.length; i++) {
		if (filtered[i] === filtered[i + 1]) {
			result.push(filtered[i] * 2);
			score += filtered[i] * 2;
			i++;
		} else {
			result.push(filtered[i]);
		}
	}

	while (result.length < row.length) result.push(0);

	return { newRow: result, score };
};

const transpose = (board: number[][]): number[][] => {
	return board[0].map((_, i) => board.map(row => row[i]));
};

const reverseRows = (board: number[][]): number[][] => {
	return board.map(row => row.slice().reverse());
};

const move = (
	board: number[][],
	direction: 'left' | 'right' | 'up' | 'down'
): { board: number[][]; score: number } => {
	let newBoard = board.map(row => [...row]);
	let totalScore = 0;

	if (direction === 'up') {
		newBoard = transpose(newBoard);
	} else if (direction === 'down') {
		newBoard = transpose(newBoard);
		newBoard = reverseRows(newBoard);
	} else if (direction === 'right') {
		newBoard = reverseRows(newBoard);
	}

	newBoard = newBoard.map(row => {
		const { newRow, score } = slide(row);
		totalScore += score;
		return newRow;
	});

	if (direction === 'up') {
		newBoard = transpose(newBoard);
	} else if (direction === 'down') {
		newBoard = reverseRows(newBoard);
		newBoard = transpose(newBoard);
	} else if (direction === 'right') {
		newBoard = reverseRows(newBoard);
	}

	return { board: newBoard, score: totalScore };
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

const generateEmptyBoard = (rows: number, columns: number): number[][] => {
	return Array.from({ length: rows }, (): number[] =>
		Array.from({ length: columns }, () => 0)
	);
};

const addRandomTile = (board: number[][]): number[][] => {
	const empty: [number, number][] = [];

	board.forEach((row, r) => {
		row.forEach((val, c) => {
			if (val === 0) {
				empty.push([r, c]);
			}
		});
	});

	if (empty.length === 0) return board;

	const [r, c] = empty[Math.floor(Math.random() * empty.length)];
	board[r][c] = Math.random() < 0.9 ? 2 : 4;

	return board;
};

const generateVisibleBoard = (board: number[][]): (number | '')[][] => {
	return board.map(row => row.map(cell => (cell === 0 ? '' : cell)));
};
