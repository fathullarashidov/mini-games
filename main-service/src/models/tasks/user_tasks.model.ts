import { Column, DataType, Model, Table } from 'sequelize-typescript';

type UserTasksModelCreation = {
	task_id: string;
	user_id: number;
};

@Table({ tableName: 'user_tasks' })
export class UserTasksModel extends Model<
	UserTasksModel,
	UserTasksModelCreation
> {
	@Column({
		type: DataType.INTEGER,
		allowNull: false,
		autoIncrement: true,
		primaryKey: true
	})
	declare id: string;

	@Column({
		type: DataType.UUID,
		allowNull: false
	})
	declare task_id: string;

	@Column({
		type: DataType.INTEGER,
		allowNull: false
	})
	declare user_id: number;
}
