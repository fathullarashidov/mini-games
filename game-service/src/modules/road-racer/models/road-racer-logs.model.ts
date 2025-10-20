import { Model, Table } from 'sequelize-typescript';

// export interface RoadRacerLogsCreationAttributes {}

@Table({ tableName: 'minesweeper_logs' })
export class RoadRacerLogsModel extends Model<RoadRacerLogsModel> {}
