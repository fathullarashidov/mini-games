import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateMinesweeperGameDto } from './dto/create-game.dto';
import { RevealCellDto } from './dto/reveal-cell.dto';
import { GameConfigService } from '../game-config/game-config.service';
import { UserService } from '../../common/user.service';
import { MinesweeperLogsModel } from './models/minesweeper-logs.model';

@Injectable()
export class MinesweeperService {
  constructor(
    @InjectModel(MinesweeperLogsModel)
    private readonly gameModel: typeof MinesweeperLogsModel,

    private gameConfigService: GameConfigService,
    private readonly userService: UserService,
  ) {}

  private maskField(
    field: string[][],
    revealed: boolean[][],
  ): (string | number)[][] {
    return field.map((row, y) =>
      row.map((cell, x) => {
        if (!revealed[y][x]) return '';
        if (cell === '0') return 0;
        return cell;
      }),
    );
  }

  async getGameById(id: string) {
    const game = await this.gameModel.findByPk(id);
    if (!game) throw new NotFoundException('Game not found');
    return game;
  }

  async createGame(dto: CreateMinesweeperGameDto) {
    const [columnsConfig, rowsConfig, user] = await Promise.all([
      await this.gameConfigService.findByName('minesweeper_columns'),
      await this.gameConfigService.findByName('minesweeper_rows'),
      await this.userService.getUser(dto.user_id),
    ]);

    if (!user) throw new NotFoundException('User not found');

    const columns = columnsConfig?.value ?? 8;
    const rows = rowsConfig?.value ?? 10;
    const mines = dto.mines || 5;

    const field = this.generateField(columns, rows, mines);

    const revealed = Array.from({ length: rows }, () =>
      Array.from({ length: columns }, () => false),
    );

    const game = await this.gameModel.create({
      user_id: user.id,
      width: columns,
      height: rows,
      mines: dto.mines,
      field,
      revealed,
      start: new Date(),
    });

    return {
      ...game.toJSON(),
      field: this.maskField(field, revealed),
    };
  }

  async revealCell(dto: RevealCellDto) {
    const game = await this.gameModel.findByPk(dto.game_id);
    if (!game) throw new NotFoundException('Game not found');
    if (game.is_finished)
      throw new BadRequestException('Game already finished');

    const user = await this.userService.getUser(game.user_id);

    const [multiplicatorCfg, winPointsCfg, losePointsCfg] = await Promise.all([
      this.gameConfigService.findByName('multiplicator'),
      this.gameConfigService.findByName('win_points'),
      this.gameConfigService.findByName('lose_points'),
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
      throw new BadRequestException('Invalid field or coordinates');
    }

    // ===== Проигрыш =====
    if (field[row][column] === 'M') {
      const updatedRevealed = field.map((r) => r.map(() => true));
      const gamePoints = BigInt(game.points || 0);
      const totalScore = gamePoints + BigInt(losePoints);

      await game.update({
        is_finished: true,
        is_win: false,
        is_lose: true,
        end: new Date(),
        revealed: updatedRevealed,
        points: totalScore,
      });

      await this.userService.updateBalance({
        user_id: user.id,
        transaction: totalScore.toString(),
        transaction_comment: 'Начисление очков за проигрыш в игре "Сапер"',
        operation: 'add',
      });

      return this.serializeBigInt({
        ...game.toJSON(),
        field: this.maskField(field, updatedRevealed),
      });
    }

    // ===== Открытие ячеек =====
    const newlyOpened = this.floodReveal(field, revealed, column, row);
    const gainFromOpen = newlyOpened * multiplicator * (game.mines ?? 5);

    const points = game.points && game.points + BigInt(gainFromOpen);
    await game.update({ points });

    const isWin = this.checkWin(field, revealed);

    // ===== Победа =====
    if (isWin) {
      const updatedRevealed = field.map((r) => r.map(() => true));

      const gamePoints = BigInt(game.points || 0);
      const totalScore = gamePoints + BigInt(winPoints);

      await game.update({
        is_finished: true,
        is_win: true,
        is_lose: false,
        end: new Date(),
        revealed: updatedRevealed,
        points: totalScore,
      });

      await this.userService.updateBalance({
        user_id: user.id,
        transaction: totalScore.toString(),
        transaction_comment: 'Начисление очков за проигрыш в игре "Сапер"',
        operation: 'add',
      });

      return this.serializeBigInt({
        ...game.toJSON(),
        field: this.maskField(field, updatedRevealed),
      });
    }

    // ===== Продолжение игры =====
    await game.update({
      revealed,
      points: game.points,
      is_finished: false,
    });

    return this.serializeBigInt({
      ...game.toJSON(),
      field: this.maskField(field, revealed),
    });
  }

  private generateField(
    width: number,
    height: number,
    mines: number,
  ): string[][] {
    const totalCells = width * height;
    const field: string[][] = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => '0'),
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
        field[y][x] = this.countMinesAround(field, x, y).toString();
      }
    }

    return field;
  }

  private countMinesAround(field: string[][], x: number, y: number): number {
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
  }

  private floodReveal(
    field: string[][],
    revealed: boolean[][],
    x: number,
    y: number,
  ): number {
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
  }

  private checkWin(field: string[][], revealed: boolean[][]): boolean {
    for (let y = 0; y < field.length; y++) {
      for (let x = 0; x < field[0].length; x++) {
        if (field[y][x] !== 'M' && !revealed[y][x]) {
          return false;
        }
      }
    }
    return true;
  }

  private serializeBigInt(obj: unknown): unknown {
    if (Array.isArray(obj)) {
      return obj.map((item) => this.serializeBigInt(item));
    } else if (obj !== null && typeof obj === 'object') {
      return Object.fromEntries(
        Object.entries(obj).map(([key, val]) => [
          key,
          this.serializeBigInt(val),
        ]),
      );
    } else if (typeof obj === 'bigint') {
      return obj.toString(); // ✅ правильно: obj, не value
    }
    return obj;
  }

  async getHistory(userId: string) {
    return this.gameModel.findAll({
      where: { user_id: userId },
    });
  }
}
