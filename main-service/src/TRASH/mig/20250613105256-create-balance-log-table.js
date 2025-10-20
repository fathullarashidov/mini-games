'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('balance_log', {
			id: {
				type: Sequelize.INTEGER,
				primaryKey: true,
				autoIncrement: true
			},
			user_id: {
				type: Sequelize.INTEGER,
				allowNull: false
			},
			week: {
				type: Sequelize.INTEGER,
				allowNull: false
			},
			transaction_date: {
				type: Sequelize.DATE,
				allowNull: false
			},
			transaction: {
				type: Sequelize.BIGINT,
				allowNull: false
			},
			transaction_comment: {
				type: Sequelize.TEXT,
				allowNull: false
			},
			balance: {
				type: Sequelize.BIGINT,
				allowNull: false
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
		await queryInterface.dropTable('balance_log');
	}
};
