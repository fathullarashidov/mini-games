import { Column, DataType, Model, Table } from 'sequelize-typescript';

type AdminsModelCreation = {
	username: string;
	password: string;
};

@Table({ tableName: 'admins', timestamps: false })
export class AdminsModel extends Model<AdminsModel, AdminsModelCreation> {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.STRING, allowNull: false, unique: true })
	username!: string;

	@Column({ type: DataType.STRING, allowNull: false })
	password!: string;
}
