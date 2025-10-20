import { Column, DataType, Model, Table } from 'sequelize-typescript';

type ScheduledJobModelCreation = {
	name: string;
	cron: string;
	description?: string;
	active?: boolean;
	timezone?: string;
};

@Table({ tableName: 'scheduled_jobs' })
export class ScheduledJobModel extends Model<
	ScheduledJobModel,
	ScheduledJobModelCreation
> {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.STRING, unique: true, allowNull: false })
	name!: string;

	@Column({ type: DataType.STRING, allowNull: false })
	cron!: string; // cron-выражение, например: "0 0 * * MON"

	@Column({ type: DataType.STRING })
	description?: string;

	@Column({ type: DataType.BOOLEAN, defaultValue: true })
	active!: boolean;

	@Column({ type: DataType.STRING })
	timezone?: string;
}
