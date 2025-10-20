'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('minesweeper_logs', {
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
        unique: true,
      },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      start: { type: Sequelize.DATE, allowNull: false, defaultValue: Date.now },
      width: { type: Sequelize.INTEGER, allowNull: false },
      height: { type: Sequelize.INTEGER, allowNull: false },
      mines: { type: Sequelize.INTEGER, allowNull: false },
      field: { type: Sequelize.JSONB, allowNull: false },
      revealed: { type: Sequelize.JSONB, allowNull: false },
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
    await queryInterface.dropTable('minesweeper_logs');
  },
};
