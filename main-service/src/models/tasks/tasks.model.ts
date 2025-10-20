import { Column, DataType, Model, Table } from 'sequelize-typescript';

type TasksModelCreation = {
	name: string;
	description: string;
	reward: bigint;
	link: string;
};

@Table({ tableName: 'tasks' })
export class TasksModel extends Model<TasksModel, TasksModelCreation> {
	@Column({
		type: DataType.UUID,
		primaryKey: true,
		defaultValue: DataType.UUIDV4
	})
	declare task_id: string;

	@Column({
		type: DataType.STRING,
		allowNull: false
	})
	declare name: string;

	@Column({
		type: DataType.TEXT,
		allowNull: false
	})
	declare description: string;

	@Column({
		type: DataType.BIGINT,
		allowNull: false
	})
	declare reward: bigint;

	@Column({
		type: DataType.STRING,
		allowNull: false
	})
	declare link: string;
}
