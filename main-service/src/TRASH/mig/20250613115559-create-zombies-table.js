'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('zombie_rush_logs', {
			id: {
				type: Sequelize.INTEGER,
				primaryKey: true,
				autoIncrement: true
			},
			name: {
				type: Sequelize.STRING,
				allowNull: false
			},
			description: {
				type: Sequelize.TEXT,
				allowNull: false
			},
			points: {
				type: Sequelize.INTEGER,
				allowNull: false,
				defaultValue: 0
			},
			required_clicks: {
				type: Sequelize.INTEGER,
				allowNull: false,
				defaultValue: 1
			}
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable('zombie_rush_logs');
	}
};
