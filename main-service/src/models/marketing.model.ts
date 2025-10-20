import { Column, DataType, Model, Table } from 'sequelize-typescript';

type MarketingModelCreationAttributes = {
	name: string;
	description: string;
	startingDate: Date;
	endingDate: Date;
};

@Table({ tableName: 'marketing', timestamps: false })
export class MarketingModel extends Model<
	MarketingModel,
	MarketingModelCreationAttributes
> {
	@Column({
		primaryKey: true,
		autoIncrement: true,
		allowNull: false,
		type: DataType.INTEGER
	})
	id!: number;

	@Column({
		type: DataType.STRING,
		allowNull: false,
		unique: true
	})
	name!: string;

	@Column({
		type: DataType.STRING,
		allowNull: false
	})
	description!: string;

	@Column({
		type: DataType.DATE,
		allowNull: false
	})
	startingDate!: Date;

	@Column({
		type: DataType.DATE,
		allowNull: false
	})
	endingDate!: Date;
}
