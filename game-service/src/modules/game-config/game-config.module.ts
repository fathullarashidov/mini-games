import { Module } from '@nestjs/common';
import { GameConfigService } from './game-config.service';
import { GameConfigController } from './game-config.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { GameConfigModel } from './models/game-config.model';

@Module({
  imports: [SequelizeModule.forFeature([GameConfigModel])],
  controllers: [GameConfigController],
  providers: [GameConfigService],
  exports: [GameConfigService],
})
export class GameConfigModule {}
