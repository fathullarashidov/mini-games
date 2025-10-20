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
			game_id: {
				type: Sequelize.UUID,
				allowNull: false,
				defaultValue: Sequelize.UUIDV4
			},
			user_id: {
				type: Sequelize.INTEGER,
				allowNull: false
			},
			start: {
				type: Sequelize.DATE,
				allowNull: false
			},
			end: {
				type: Sequelize.DATE,
				allowNull: false
			},
			is_finished: {
				type: Sequelize.BOOLEAN,
				allowNull: false,
				defaultValue: false
			},
			killed_zombies: {
				type: Sequelize.ARRAY(Sequelize.INTEGER),
				allowNull: false,
				defaultValue: []
			},
			points: {
				type: Sequelize.INTEGER,
				allowNull: false,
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
		await queryInterface.dropTable('zombie_rush_logs');
	}
};
