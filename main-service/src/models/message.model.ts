import { Optional } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface MassageAttributes {
	id: number;
	name: string;
	text_ru: string;
	text_uz: string;
	comment: string;
}

export type MassageCreationAttributes = Optional<MassageAttributes, 'id'>;

@Table({ tableName: 'messages' })
export class MassageModel
	extends Model<MassageAttributes, MassageCreationAttributes>
	implements MassageAttributes
{
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	id!: number;

	@Column({ type: DataType.STRING(), allowNull: false })
	name!: string;

	@Column({ type: DataType.TEXT(), allowNull: false })
	text_ru!: string;

	@Column({ type: DataType.TEXT(), allowNull: false })
	text_uz!: string;

	@Column({ type: DataType.TEXT(), allowNull: false })
	comment!: string;
}
