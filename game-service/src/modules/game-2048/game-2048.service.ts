import { HttpException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateGameDto } from './dto/create-game-2048.dto';
import { MoveDto } from './dto/move.dto';
import { GameConfigService } from '../game-config/game-config.service';
import {
  Game2048LogsCreationAttributes,
  Game2048LogsModel,
} from './models/game-2048-logs.model';
import { UserService } from '../../common/user.service';

@Injectable()
export class Game2048Service {
  constructor(
    @InjectModel(Game2048LogsModel)
    private gameModel: typeof Game2048LogsModel,

    private gameConfigService: GameConfigService,
    private readonly userService: UserService,
  ) {}

  async createGame(dto: CreateGameDto) {
    const [columnsConfig, rowsConfig, user] = await Promise.all([
      this.gameConfigService.findByName('game2048_columns'),
      this.gameConfigService.findByName('game2048_rows'),
      this.userService.getUser(dto.user_id),
    ]);
    if (!user || dto.user_id <= 0) {
      throw new HttpException('Пользователь не найден', 404);
    }
    if (!columnsConfig || !rowsConfig) {
      throw new HttpException('Настройки игры 2048 не найдены', 404);
    }
    const columns = columnsConfig?.value ?? 4;
    const rows = rowsConfig?.value ?? 4;

    let board = this.generateEmptyBoard(rows, columns);
    board = this.addRandomTile(board);
    board = this.addRandomTile(board);
    const visible_board = this.generateVisibleBoard(board);

    const payload: Game2048LogsCreationAttributes = {
      user_id: dto.user_id,
      start: new Date(),
      board,
      visible_board,
    };

    return await this.gameModel.create(payload);
  }

  async makeMove(dto: MoveDto) {
    const game = await this.gameModel.findOne({
      where: { game_id: dto.game_id },
    });
    if (!game) throw new HttpException('Игра не найдена', 404);
    if (game.is_finished) {
      throw new HttpException('Игра уже завершена', 400);
    }

    const { board, score: addScore } = this.move(game.board, dto.direction);
    const newBoard = this.addRandomTile(board);

    const isGameOver = !['left', 'right', 'up', 'down'].some((dir) => {
      const { board: testBoard } = this.move(
        JSON.parse(JSON.stringify(newBoard)),
        dir as any,
      );
      return JSON.stringify(testBoard) !== JSON.stringify(newBoard);
    });

    const points = BigInt(game.points || 0) + BigInt(addScore);
    console.log('points', points.toString());
    console.log('points', points);

    await game.update({
      board: newBoard,
      visible_board: this.generateVisibleBoard(newBoard),
      points,
      is_finished: isGameOver,
    });

    console.log('Updated balance:', {
      user_id: game.user_id,
      transaction: points.toString(),
      transaction_comment: 'Начисление очков за проигрыш в игре "2048"',
      operation: 'add',
    });

    if (isGameOver) {
      const duration =
        (new Date().getTime() - new Date(game.createdAt).getTime()) / 1000;

      const scoreRatio = await this.gameConfigService.findByName('score_ratio');

      const isWin = game.board.flat().includes(2048);

      const points =
        BigInt(game.points || 0) * BigInt(scoreRatio?.value || 100);

      console.log('points', points);

      const updatedBalance = this.userService.updateBalance({
        user_id: game.user_id,
        transaction: points.toString(),
        transaction_comment: 'Начисление очков за проигрыш в игре "2048"',
        operation: 'add',
      });

      console.log('Updated balance:', updatedBalance);

      const [gameLog] = await Promise.all([
        game.update({
          points,
          duration: Math.floor(duration),
          is_win: isWin,
          is_lose: !isWin,
          is_finished: true,
          end: new Date(),
        }),
      ]);

      return { ...gameLog.toJSON(), updatedBalance };
    }

    return game;
  }

  async finishGame(game_id: string) {
    const game = await this.gameModel.findOne({ where: { game_id } });
    if (!game || game.is_finished) return game;

    game.is_finished = true;
    await game.save();

    const duration =
      (new Date().getTime() - new Date(game.createdAt).getTime()) / 1000; // todo NaN

    const scoreRatio =
      (await this.gameConfigService.findByName('score_ratio'))?.value ?? 100;

    const isWin = game.board.flat().includes(2048);

    const score = BigInt(game.points || 0) * BigInt(scoreRatio);

    const [balanceLog, gameLog] = await Promise.all([
      this.userService.updateBalance({
        user_id: game.user_id,
        transaction: score.toString(),
        transaction_comment: 'Начисление очков за проигрыш в игре "2048"',
        operation: 'add',
      }),
      await game.update({
        points: score,
        duration: 10,
        is_win: isWin,
        is_lose: !isWin,
        is_finished: true,
        end: new Date(),
      }),
    ]);

    console.log('Updated balance:', balanceLog);

    return { ...gameLog.toJSON(), balanceLog };
  }

  async getHistory(user_id: string) {
    return this.gameModel.findAll({
      where: { user_id },
    });
  }

  private slide(row: number[]): { newRow: number[]; score: number } {
    const filtered = row.filter((n) => n !== 0);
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
  }

  private transpose(board: number[][]): number[][] {
    return board[0].map((_, i) => board.map((row) => row[i]));
  }

  private reverseRows(board: number[][]): number[][] {
    return board.map((row) => row.slice().reverse());
  }

  private move(
    board: number[][],
    direction: 'left' | 'right' | 'up' | 'down',
  ): { board: number[][]; score: number } {
    let newBoard = board.map((row) => [...row]);
    let totalScore = 0;

    if (direction === 'up') {
      newBoard = this.transpose(newBoard);
    } else if (direction === 'down') {
      newBoard = this.transpose(newBoard);
      newBoard = this.reverseRows(newBoard);
    } else if (direction === 'right') {
      newBoard = this.reverseRows(newBoard);
    }

    newBoard = newBoard.map((row) => {
      const { newRow, score } = this.slide(row);
      totalScore += score;
      return newRow;
    });

    if (direction === 'up') {
      newBoard = this.transpose(newBoard);
    } else if (direction === 'down') {
      newBoard = this.reverseRows(newBoard);
      newBoard = this.transpose(newBoard);
    } else if (direction === 'right') {
      newBoard = this.reverseRows(newBoard);
    }

    return { board: newBoard, score: totalScore };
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

  private generateEmptyBoard(rows: number, columns: number): number[][] {
    return Array.from({ length: rows }, (): number[] =>
      Array.from({ length: columns }, () => 0),
    );
  }

  private addRandomTile(board: number[][]): number[][] {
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
  }

  private generateVisibleBoard(board: number[][]): (number | '')[][] {
    return board.map((row) => row.map((cell) => (cell === 0 ? '' : cell)));
  }
}
