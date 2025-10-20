import {Optional} from 'sequelize';
import {Column, DataType, Model, Table} from 'sequelize-typescript';

export interface MessagesModelAttributes {
  id: number;
  name: string;
  text_ru: string;
  text_uz: string;
  comment?: string;
}

export type MessageCreationAttributes = Optional<MessagesModelAttributes, 'id'>;

@Table({tableName: 'messages', timestamps: false})
export class MessageModel extends Model<MessagesModelAttributes, MessageCreationAttributes> implements MessagesModelAttributes {
  @Column({type: DataType.INTEGER, primaryKey: true, autoIncrement: true})
  id!: number;

  @Column({type: DataType.STRING, allowNull: false, unique: true})
  name!: string;

  @Column({type: DataType.TEXT, allowNull: false})
  text_ru!: string;

  @Column({type: DataType.TEXT, allowNull: false})
  text_uz!: string;

  @Column({type: DataType.TEXT, allowNull: true})
  comment?: string;
}