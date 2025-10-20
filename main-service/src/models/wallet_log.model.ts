import { Optional } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface WalletLogAttributes {
	id: number;
	user_id: number;
	transaction_date: Date;
	transaction: bigint;
	transaction_comment: string;
	wallet: bigint;
	status?: string;
	type: string; // 'card' | 'phone'
}

export type WalletLogCreationAttributes = Optional<WalletLogAttributes, 'id'>;

@Table({ tableName: 'wallet_log' })
export class WalletLogModel
	extends Model<WalletLogAttributes, WalletLogCreationAttributes>
	implements WalletLogAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.INTEGER, allowNull: false })
	user_id!: number;

	@Column({ type: DataType.DATE, allowNull: false })
	transaction_date!: Date;

	@Column({ type: DataType.BIGINT, allowNull: false })
	transaction!: bigint;

	@Column({ type: DataType.TEXT, allowNull: false })
	transaction_comment!: string;

	@Column({ type: DataType.BIGINT, allowNull: false })
	wallet!: bigint;

	@Column({ type: DataType.STRING, allowNull: true, defaultValue: 'pending' })
	status?: string;

	@Column({ type: DataType.STRING, allowNull: false })
	type!: string;
}
