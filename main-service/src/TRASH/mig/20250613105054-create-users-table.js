'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('users', {
			id: {
				type: Sequelize.INTEGER,
				autoIncrement: true,
				primaryKey: true,
				allowNull: false
			},
			chat_id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				unique: true
			},
			language: {
				type: Sequelize.STRING,
				allowNull: false
			},
			username: {
				type: Sequelize.STRING,
				allowNull: false,
				unique: true
			},
			promo_accepted: {
				type: Sequelize.BOOLEAN,
				allowNull: true,
				defaultValue: true
			},
			ref: {
				type: Sequelize.STRING,
				allowNull: true,
				defaultValue: null
			},
			phone: {
				type: Sequelize.BIGINT,
				allowNull: true,
				defaultValue: null,
				unique: true
			},
			balance: {
				type: Sequelize.BIGINT,
				allowNull: false,
				defaultValue: 0
			},
			wallet: {
				type: Sequelize.BIGINT,
				allowNull: true,
				defaultValue: 0
			},
			boosts: {
				type: Sequelize.INTEGER,
				allowNull: true,
				defaultValue: 0
			},
			createdAt: {
				type: Sequelize.DATE,
				allowNull: false,
				defaultValue: Sequelize.fn('NOW')
			},
			updatedAt: {
				type: Sequelize.DATE,
				allowNull: false,
				defaultValue: Sequelize.fn('NOW')
			}
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable('users');
	}
};
