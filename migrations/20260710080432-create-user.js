'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER.UNSIGNED,
      },
      username: {
        type: Sequelize.STRING
      },
      email: {
        allowNull: false,
        type: Sequelize.STRING
      },
      password: {
        type: Sequelize.STRING
      },
      nickname: {
        type: Sequelize.STRING
      },
      avatar: {
        type: Sequelize.STRING
      },
      sex: {
        allowNull: false,
        defaultValue: 9,
        type: Sequelize.TINYINT.UNSIGNED
      },
      role: {
        allowNull: false,
        defaultValue: 0,
        type: Sequelize.TINYINT.UNSIGNED
      },
      company: {
        type: Sequelize.STRING
      },
      introduce: {
        type: Sequelize.TEXT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
    //索引
    await queryInterface.addIndex('Users', {
      fields: ['email'],// 索引字段 
      unique: true //唯一索引
    });
    await queryInterface.addIndex('Users', {
      fields: ['username'],
      unique: true
    });
    await queryInterface.addIndex('Users', {
      fields: ['nickname'],
      unique: true
    });
    await queryInterface.addIndex('Users', {
      fields: ['role'],
    });

  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users');
  }
};