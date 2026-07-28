'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
   await queryInterface.bulkInsert('Courses', [
     {
       categoryId: 1,
       userId:1,
       name: 'html深入',
       recommended:true,
       introductory:true,
       createdAt: new Date(),
       updatedAt: new Date()
     },
      {
       categoryId: 2,
       userId:1,
       name: 'javascript课程',
       recommended:true,
       introductory:true,
       createdAt: new Date(),
       updatedAt: new Date()
     },
      {
       categoryId: 3,
       userId:2,
       name: 'css入门',
       recommended:true,
       introductory:true,
       createdAt: new Date(),
       updatedAt: new Date()
     },
   ])
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('Courses', null, {})
  }
};
