import { Module } from '@nestjs/common';
import { MinesweeperService } from './minesweeper.service';
import { MinesweeperController } from './minesweeper.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { GameConfigModule } from '../game-config/game-config.module';
import { CommonModule } from '../../common/common.module';
import { MinesweeperLogsModel } from './models/minesweeper-logs.model';

@Module({
  imports: [
    SequelizeModule.forFeature([MinesweeperLogsModel]),
    GameConfigModule,
    CommonModule,
  ],
  controllers: [MinesweeperController],
  providers: [MinesweeperService],
  exports: [MinesweeperService],
})
export class MinesweeperModule {}
