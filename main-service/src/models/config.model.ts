import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface ConfigAttributes {
	id: number;
	name: string;
	value: number;
}

export type ConfigCreationAttributes = Omit<ConfigAttributes, 'id'>;

@Table({ tableName: 'configs', timestamps: false })
export class ConfigModel
	extends Model<ConfigAttributes, ConfigCreationAttributes>
	implements ConfigAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.STRING, allowNull: false, unique: true })
	name!: string;

	@Column({ type: DataType.INTEGER, allowNull: false })
	value!: number;
}
