import { Optional } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface WeekRatingAttributes {
	id: number;
	user_id: number;
	week: number;
	week_points: bigint;
}

export type WeekRatingCreationAttributes = Optional<WeekRatingAttributes, 'id'>;

@Table({ tableName: 'week_ratings' })
export class WeekRatingModel
	extends Model<WeekRatingAttributes, WeekRatingCreationAttributes>
	implements WeekRatingAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.INTEGER, allowNull: false })
	user_id!: number;

	@Column({ type: DataType.INTEGER, allowNull: false })
	week!: number;

	@Column({ type: DataType.BIGINT, allowNull: false })
	week_points!: bigint;
}
