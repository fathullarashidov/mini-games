import { Optional } from 'sequelize';
import {
	BeforeSave,
	Column,
	DataType,
	Model,
	Table
} from 'sequelize-typescript';

export interface BoostAttributes {
	id: number;
	user_id: number;
	date_start: Date;
	date_end: Date;
	multiplicator: number;
}

export type BoostCreationAttributes = Optional<BoostAttributes, 'id'>;

@Table({ tableName: 'boost' })
export class BoostModel
	extends Model<BoostAttributes, BoostCreationAttributes>
	implements BoostAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.INTEGER, allowNull: false })
	user_id!: number;

	@Column({ type: DataType.DATE, allowNull: false })
	date_start!: Date;

	@Column({ type: DataType.DATE, allowNull: false })
	date_end!: Date;

	@Column({ type: DataType.INTEGER, allowNull: false })
	multiplicator!: number;

	@BeforeSave
	static floorMultiplicator(instance: BoostModel) {
		instance.multiplicator = Math.floor(instance.multiplicator);
	}
}
