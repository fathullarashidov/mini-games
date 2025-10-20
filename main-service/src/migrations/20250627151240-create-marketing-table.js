'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('marketing', {
			id: {
				type: Sequelize.INTEGER,
				autoIncrement: true,
				primaryKey: true,
				allowNull: false
			},
			name: {
				type: Sequelize.STRING,
				allowNull: false,
				unique: true
			},
			description: {
				type: Sequelize.STRING,
				allowNull: false
			},
			startingDate: {
				type: Sequelize.DATE,
				allowNull: false
			},
			endingDate: {
				type: Sequelize.DATE,
				allowNull: false
			}
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable('marketing');
	}
};
