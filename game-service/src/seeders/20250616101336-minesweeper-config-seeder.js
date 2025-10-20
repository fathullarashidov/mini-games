'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      'game_config',
      [
        {
          name: 'minesweeper_columns',
          value: 5,
        },
        {
          name: 'minesweeper_rows',
          value: 5,
        },
        {
          name: 'multiplicator',
          value: 100,
        },
        {
          name: 'lose_points',
          value: 3000,
        },
        {
          name: 'win_points',
          value: 10000,
        },
      ],
      {},
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('game_config', null, {});
  },
};
