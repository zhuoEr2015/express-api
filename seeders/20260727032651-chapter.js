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
   await queryInterface.bulkInsert('Chapters', [
     {
       courseId: 1,
       title: 'css 课程介绍',
       content: 'css 的全名是层叠样式表，官方觉得解释为层叠样式表，css 的作用是定义网页的样式，比如颜色、字体、背景色、边框、对齐方式等等。',
       video:'',
       rank: 1,
       chaptersCount:1,
       createdAt: new Date(),
       updatedAt: new Date()
     },{
       courseId: 2,
       title: 'node.js 课程介绍',
       content: 'node.js 是一个基于 Chrome V8 引擎的 JavaScript 运行环境，用于构建可扩展的网络应用。',
       video:'',
       rank: 1,
       chaptersCount:2,
       createdAt: new Date(),
       updatedAt: new Date()
     },{
       courseId: 2,
       title: '安装 node.js',
       content: 'node.js 可以从官网下载安装，也可以使用 nvm 管理 node.js 的版本，nvm 的安装方法可以参考 nvm 的官方文档。',
       video:'',
       rank: 2,
       chaptersCount:3,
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
    await queryInterface.bulkDelete('Chapters', null, {});
  }
};
