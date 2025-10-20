'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('wallet_log', {
			id: {
				type: Sequelize.INTEGER,
				primaryKey: true,
				autoIncrement: true
			},
			user_id: {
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
			wallet: {
				type: Sequelize.BIGINT,
				allowNull: false
			},
			status: {
				type: Sequelize.STRING,
				allowNull: true,
				defaultValue: 'pending' // Possible values: 'pending', 'success', 'denied'
			},
			type: {
				type: Sequelize.STRING,
				allowNull: false
			}
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable('wallet_log');
	}
};
