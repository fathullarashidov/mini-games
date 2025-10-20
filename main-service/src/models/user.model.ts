import { Column, DataType, Model, Table } from 'sequelize-typescript';
import { Optional } from 'sequelize';

export interface UserAttributes {
	id: number;
	chat_id: bigint;
	language: 'ru' | 'uz';
	username: string;

	promo_accepted?: boolean;
	ref?: string;
	phone?: bigint;

	boosts?: number;
	balance?: bigint;
	wallet?: bigint;
}

export type UserCreationAttributes = Optional<UserAttributes, 'id'>;

@Table({
	tableName: 'users'
})
export class UserModel
	extends Model<UserAttributes, UserCreationAttributes>
	implements UserAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.BIGINT, allowNull: false, unique: true })
	chat_id!: bigint;

	@Column({ type: DataType.STRING, allowNull: false })
	language!: 'ru' | 'uz';

	@Column({ type: DataType.STRING, allowNull: false, unique: true })
	username!: string;

	@Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: true })
	promo_accepted?: boolean;

	@Column({ type: DataType.STRING, allowNull: true, defaultValue: null })
	ref?: string;

	@Column({
		type: DataType.BIGINT,
		allowNull: true,
		defaultValue: null,
		unique: true
	})
	phone?: bigint;

	@Column({ type: DataType.BIGINT, allowNull: false, defaultValue: 0 })
	balance?: bigint;

	@Column({ type: DataType.BIGINT, allowNull: true, defaultValue: 0 })
	wallet?: bigint;

	@Column({ type: DataType.INTEGER, allowNull: true, defaultValue: 0 })
	boosts?: number;
}
