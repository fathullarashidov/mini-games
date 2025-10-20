import { Column, DataType, Model, Table } from 'sequelize-typescript';

type GameConfigModelCreation = {
  name: string;
  value: number;
};

@Table({ tableName: 'game_config', timestamps: false })
export class GameConfigModel extends Model<
  GameConfigModel,
  GameConfigModelCreation
> {
  @Column({
    primaryKey: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    allowNull: false,
    unique: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare name: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare value: number;
}
