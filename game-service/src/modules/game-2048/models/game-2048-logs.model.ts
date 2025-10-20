import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface Game2048LogsCreationAttributes {
  user_id: number;
  start: Date;
  visible_board: (number | '')[][];
  board: number[][];

  points?: bigint;
  is_finished?: boolean;
  is_win?: boolean;
  is_lose?: boolean;
  end?: Date;
  duration?: number;
}

@Table({ tableName: 'game_2048_logs', timestamps: false })
export class Game2048LogsModel extends Model<
  Game2048LogsModel,
  Game2048LogsCreationAttributes
> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
    allowNull: false,
  })
  declare game_id: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare user_id: number;

  @Column({ type: DataType.DATE, allowNull: false })
  declare start: Date;

  @Column({ type: DataType.JSONB, allowNull: false, defaultValue: [] })
  declare visible_board: (number | '')[][];

  @Column({ type: DataType.JSONB, allowNull: false, defaultValue: [] })
  declare board: number[][];

  @Column({ type: DataType.DATE, allowNull: true, defaultValue: null })
  declare end?: Date;

  @Column({ type: DataType.INTEGER, allowNull: true, defaultValue: null })
  declare duration?: number;

  @Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: false })
  declare is_finished?: boolean;

  @Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: null })
  declare is_win?: boolean;

  @Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: null })
  declare is_lose?: boolean;

  @Column({ type: DataType.BIGINT, allowNull: true, defaultValue: null })
  declare points?: bigint;
}
