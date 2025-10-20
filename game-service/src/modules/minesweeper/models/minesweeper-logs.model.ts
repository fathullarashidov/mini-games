import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface MinesweeperLogsCreationAttributes {
  user_id: number;
  start: Date;
  width: number;
  height: number;
  mines: number;
  field: string[][];
  revealed: boolean[][];

  is_finished?: boolean;
  is_win?: boolean;
  is_lose?: boolean;
  end?: Date;
  duration?: number;
  points?: bigint;
}

@Table({ tableName: 'minesweeper_logs', timestamps: false })
export class MinesweeperLogsModel extends Model<
  MinesweeperLogsModel,
  MinesweeperLogsCreationAttributes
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
    unique: true,
  })
  declare game_id: string;

  // foreign key to user
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare user_id: number;

  @Column({ type: DataType.DATE, allowNull: false, defaultValue: Date.now })
  declare start: Date;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare width: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare height: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare mines: number;

  @Column({ type: DataType.JSONB, allowNull: false })
  declare field: string[][];

  @Column({ type: DataType.JSONB, allowNull: false })
  declare revealed: boolean[][];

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
