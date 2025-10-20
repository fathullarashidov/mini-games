import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface GameAttributes {
	id: number;
	name: string;
	description: string;
	is_active?: boolean;
}

export type GameCreationAttributes = Omit<GameAttributes, 'id'>;

@Table({
	tableName: 'games'
})
export class GameModel
	extends Model<GameAttributes, GameCreationAttributes>
	implements GameAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.STRING, allowNull: false, unique: true })
	name!: string;

	@Column({ type: DataType.TEXT, allowNull: false })
	description!: string;

	@Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: true })
	is_active?: boolean;
}
