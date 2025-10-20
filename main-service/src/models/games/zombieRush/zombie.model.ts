import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface ZombieAttributes {
	id: number;
	name: string;
	description: string;
	points: number;
	required_clicks: number;
}

export type ZombieCreationAttributes = Omit<ZombieAttributes, 'id'>;

@Table({
	tableName: 'zombies',
	timestamps: false
})
export class ZombieModel
	extends Model<ZombieAttributes, ZombieCreationAttributes>
	implements ZombieAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.STRING, allowNull: false })
	name!: string;

	@Column({ type: DataType.TEXT, allowNull: false })
	description!: string;

	@Column({ type: DataType.INTEGER, allowNull: false })
	points!: number;

	@Column({
		type: DataType.INTEGER,
		allowNull: false,
		defaultValue: 1
	})
	required_clicks!: number;
}
