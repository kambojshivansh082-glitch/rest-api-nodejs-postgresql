'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface, Sequelize) {
    const password = process.env.ADMIN_PASSWORD;
    const hashPassword = bcrypt.hashSync(password, 10);

    await queryInterface.bulkInsert(
      'user',
      [
        {
          userType: '0',
          firstName: 'John',
          lastName: 'Doe',
          email: process.env.ADMIN_EMAIL,
          password: hashPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      'user',
      { userType: '0' },
      {}
    );
  },
};



// //seeders/

// Used to insert default data.