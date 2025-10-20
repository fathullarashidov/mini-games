'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      'game_config',
      [
        {
          name: 'game2048_columns',
          value: 4,
        },
        {
          name: 'game2048_rows',
          value: 4,
        },
        {
          name: 'game2048_score_ratio',
          value: 100,
        },
      ],
      {},
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('game_config', null, {});
  },
};
