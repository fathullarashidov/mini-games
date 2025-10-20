'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('game_2048_logs', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
      },
      game_id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      start: { type: Sequelize.DATE, allowNull: false },
      visible_board: {
        type: Sequelize.JSONB,
        allowNull: false,
        defaultValue: [],
      },
      board: { type: Sequelize.JSONB, allowNull: false, defaultValue: [] },

      end: { type: Sequelize.DATE, allowNull: true, defaultValue: null },
      duration: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: null,
      },
      is_finished: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      is_win: { type: Sequelize.BOOLEAN, allowNull: true, defaultValue: null },
      is_lose: { type: Sequelize.BOOLEAN, allowNull: true, defaultValue: null },
      points: { type: Sequelize.BIGINT, allowNull: true, defaultValue: null },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('game_2048_logs');
  },
};
