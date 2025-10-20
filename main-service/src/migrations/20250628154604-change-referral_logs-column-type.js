'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.changeColumn('referral_logs', 'inviter_id', {
			type: Sequelize.STRING,
			allowNull: true,
			defaultValue: null
		});
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.changeColumn('referral_logs', 'inviter_id', {
			type: Sequelize.INTEGER,
			allowNull: true,
			defaultValue: null
		});
	}
};
