'use strict'

/** @type {import('sequelize-cli').Migration} */
const bcrypt = require('bcryptjs')
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
    await queryInterface.bulkInsert('Users', [
      {
        email:'admin@admin.com',
        username: 'admin',
        password: bcrypt.hashSync('123123',10),
        nickname:'超级管理员',
        sex:2,
        role:100,
        createdAt: new Date(),
        updatedAt: new Date()
      }, {
        email:'user1@admin.com',
        username: 'user1',
        password:bcrypt.hashSync('123123',10),
        nickname:'普通用户1',
        sex:0,
        role:0,
        createdAt: new Date(),
        updatedAt: new Date()
      }, {
        email:'user2@admin.com',
        username: 'user2',
        password:bcrypt.hashSync('123123',10),
        nickname:'普通用户2',
        sex:0,
        role:0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ])
  },

   async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('Users', null, {})
  },
}
