import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { RoadRacerLogsModel } from './models/road-racer-logs.model';

@Module({
  imports: [SequelizeModule.forFeature([RoadRacerLogsModel])],
})
export class RoadRacerModule {}
