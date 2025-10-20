import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface BalanceLogAttributes {
	id: number;
	user_id: number;
	week: number;
	transaction_date: Date;
	transaction: bigint;
	transaction_comment: string;
	balance: bigint;
}

export type BalanceLogCreationAttributes = Omit<BalanceLogAttributes, 'id'>;

@Table({ tableName: 'balance_log' })
export class BalanceLogModel
	extends Model<BalanceLogAttributes, BalanceLogCreationAttributes>
	implements BalanceLogAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.INTEGER, allowNull: false })
	user_id!: number;

	@Column({ type: DataType.INTEGER, allowNull: false })
	week!: number;

	@Column({ type: DataType.DATE, allowNull: false })
	transaction_date!: Date;

	@Column({ type: DataType.BIGINT, allowNull: false })
	transaction!: bigint;

	@Column({ type: DataType.TEXT, allowNull: false })
	transaction_comment!: string;

	@Column({ type: DataType.BIGINT, allowNull: false })
	balance!: bigint;
}
