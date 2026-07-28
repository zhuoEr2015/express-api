'use strict'
const { Model } = require('sequelize')
const moment = require('moment/moment')
moment.locale('zh-cn')
module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // 关联模型
      models.Course.belongsTo(models.Category, {
        foreignKey: 'categoryId',
        as: 'category',
      })
      models.Course.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user',
      })
      // 课程有多个章节
      models.Course.hasMany(models.Chapter, {
        foreignKey: 'courseId',
        as: 'chapters',
      })
      // 课程有多个点赞用户;多对多
      models.Course.belongsToMany(models.User, {
        through: models.Like,
        foreignKey: 'courseId',
        as: 'likeUsers',
      })
    }
  }
  Course.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: '课程名称 必须填写',
          },
          notEmpty: {
            msg: '课程名称 必须填写',
          },
        },
      },
      categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: {
            msg: '分类ID 必须填写',
          },
          notEmpty: {
            msg: '分类ID 必须填写',
          },
          async isPresent(value) {
            const category = await sequelize.models.Category.findByPk(value)
            if (!category) {
              throw new Error('分类ID 不存在')
            }
          },
        },
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: {
            msg: '用户ID 必须填写',
          },
          notEmpty: {
            msg: '用户ID 必须填写',
          },
          async isPresent(value) {
            const user = await sequelize.models.User.findByPk(value)
            if (!user) {
              throw new Error('用户ID 不存在')
            }
          },
        },
      },
      image: {
        type: DataTypes.STRING,
        // allowNull: false,
        // validate: {
        //   notNull: {
        //     msg: '课程封面 必须填写'
        //   },
        //   notEmpty: {
        //     msg: '课程封面 必须填写'
        //   },
        // },
      },
      recommended: {
        type: DataTypes.BOOLEAN,
      },
      introductory: {
        type: DataTypes.TEXT,
      },
      content: DataTypes.TEXT,
      likesCount: DataTypes.INTEGER,
      chapterCount: DataTypes.INTEGER,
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
      modelName: 'Course',
    },
  )
  return Course
}
