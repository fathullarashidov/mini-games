'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('configs', {
			id: {
				type: Sequelize.INTEGER,
				primaryKey: true,
				autoIncrement: true
			},
			name: {
				type: Sequelize.STRING,
				allowNull: false,
				unique: true
			},
			value: {
				type: Sequelize.INTEGER,
				allowNull: false
			}
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable('configs');
	}
};
