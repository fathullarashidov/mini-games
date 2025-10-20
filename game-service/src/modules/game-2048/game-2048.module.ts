import { SequelizeModule } from '@nestjs/sequelize';
import { Game2048Controller } from './game-2048.controller';
import { Game2048Service } from './game-2048.service';
import { Module } from '@nestjs/common';
import { GameConfigModule } from '../game-config/game-config.module';
import { Game2048LogsModel } from './models/game-2048-logs.model';
import { CommonModule } from '../../common/common.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Game2048LogsModel]),
    GameConfigModule,
    CommonModule,
  ],
  controllers: [Game2048Controller],
  providers: [Game2048Service],
})
export class Game2048Module {}
