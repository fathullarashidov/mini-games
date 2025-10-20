'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.changeColumn('users', 'chat_id', {
			type: Sequelize.BIGINT,
			allowNull: false,
			unique: true
		});
		await queryInterface.changeColumn('users', 'ref', {
			type: Sequelize.STRING,
			allowNull: true
		});
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.changeColumn('users', 'chat_id', {
			type: Sequelize.INTEGER,
			allowNull: false,
			unique: true
		});
		await queryInterface.changeColumn('users', 'ref', {
			type: Sequelize.STRING,
			allowNull: true
		});
	}
};
