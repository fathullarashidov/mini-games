import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface ZombieRushLogsAttributes {
	id: number;
	user_id: number;
	game_id?: string;

	start: Date;
	end: Date;
	killed_zombies: number[];
	points: number;
	is_finished: boolean;
}

export type ZombieRushLogsCreationAttributes = Omit<
	ZombieRushLogsAttributes,
	'id'
>;

@Table({ tableName: 'zombie_rush_logs' })
export class ZombieRushLogsModel
	extends Model<ZombieRushLogsAttributes, ZombieRushLogsCreationAttributes>
	implements ZombieRushLogsAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({
		type: DataType.UUID,
		allowNull: false,
		defaultValue: DataType.UUIDV4
	})
	game_id!: string;

	@Column({ type: DataType.INTEGER, allowNull: false })
	user_id!: number;

	@Column({ type: DataType.DATE, allowNull: false })
	start!: Date;

	@Column({ type: DataType.DATE, allowNull: false })
	end!: Date;

	@Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
	is_finished!: boolean;

	@Column({
		type: DataType.ARRAY(DataType.INTEGER),
		defaultValue: [],
		allowNull: false
	})
	killed_zombies!: number[];

	@Column({ type: DataType.INTEGER, allowNull: true, defaultValue: 0 })
	points!: number;
}
