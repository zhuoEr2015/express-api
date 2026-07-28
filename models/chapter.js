'use strict'
const { Model } = require('sequelize')
const moment = require('moment/moment')
moment.locale('zh-cn')
module.exports = (sequelize, DataTypes) => {
  class Chapter extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // 增加关联
      models.Chapter.belongsTo(models.Course, {
        foreignKey: 'courseId',
        as: 'course',
      })
    }
  }
  Chapter.init(
    {
      courseId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notEmpty: { msg: '课程ID不能为空' },
          notEmpty: { msg: '课程ID不能为空' },
          async isPresent(value) {
            const course = await sequelize.models.Course.findByPk(value)
            if (!course) {
              throw new Error('课程不存在')
            }
          },
        },
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: '章节名称 必须填写',
          },
          notEmpty: {
            msg: '章节名称 必须填写',
          },
          len: {
            args: [2, 45],
            msg: '章节名称 长度必须在2-45之间',
          },
        },
      },
      content: DataTypes.TEXT,
      video: {
        type: DataTypes.STRING,
        validate: {
          isUrl: {
            msg: '视频地址格式不正确',
          },
        },
      },
      rank: DataTypes.INTEGER,
      createdAt: {
        type: DataTypes.DATE,
        get() {
          return moment(this.getDataValue('createdAt')).format('LL')
        },
      },
      updatedAt: {
        type: DataTypes.DATE,
        get() {
          return moment(this.getDataValue('updatedAt')).format('LL')
        },
      },
    },
    {
      sequelize,
      modelName: 'Chapter',
    },
  )
  return Chapter
}
