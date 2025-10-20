import { Column, DataType, Model, Table } from 'sequelize-typescript';

export type ReferralLogModelCreation = {
	inviter_id: string;
	invited_id: number;
	bonus_given?: boolean;
};

@Table({ tableName: 'referral_logs', timestamps: true })
export class ReferralLogModel extends Model<
	ReferralLogModel,
	ReferralLogModelCreation
> {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	declare id: number;

	@Column({ type: DataType.STRING, allowNull: false })
	declare inviter_id: string;

	@Column({ type: DataType.INTEGER, allowNull: false })
	declare invited_id: number;

	@Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: false })
	declare bonus_given: boolean;
}
