'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require('bcryptjs');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // 用户有多个课程
      models.User.hasMany(models.Course, {
        foreignKey: 'userId',
        as: 'courses'
      });
      models.User.belongsToMany(models.Course, {
        through: models.Like,
        foreignKey: 'userId',
        as: 'likeCourses'
      }); 
    }
  }
  User.init({
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notNull: {
          msg: '用户名不能为空'
        },
        notEmpty: {
          msg: '用户名不能为空'
        },
        len: {
          args: [2,45],
          msg: '用户名长度必须在2-45之间'
        },
        async isUnique(value) {
          const user = await User.findOne({
            where: {
              username: value
            }
          });
          if (user) {
            throw new Error('用户名已存在');
          }
        }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notNull: {
          msg: '邮箱不能为空'
        },
        notEmpty: {
          msg: '邮箱不能为空'
        },
        isEmail: {
          msg: '请输入正确的邮箱地址'
        },
        async isUnique(value) {
          const user = await User.findOne({
            where: {
              email: value
            }
          });
          if (user) {
            throw new Error('邮箱已存在');
          }
        }

      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: '密码不能为空'
        },
        notEmpty: {
          msg: '密码不能为空'
        },
        // len: {
        //   args: [6,45],
        //   msg: '密码长度必须在6-45之间'
        // }
        // 加密验证
        set(value) {
          // const salt = bcrypt.genSaltSync(10);
          // const hash = bcrypt.hashSync(value, salt);
          // this.setDataValue('password', hash);
          if(value.length>=6 && value.length<=45){
            const salt = bcrypt.genSaltSync(10);
            const hash = bcrypt.hashSync(value, salt);
            this.setDataValue('password', hash);
          }else{
            throw new Error('密码长度必须在6-45之间');
          }
        }
      }
    },
    nickname: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: '昵称不能为空'
        },
        notEmpty: {
          msg: '昵称不能为空'
        },
        len: {
          args: [2,45],
          msg: '昵称长度必须在2-45之间'
        }
      }
    },
    avatar: {
      type: DataTypes.STRING,
      // allowNull: false,
      // validate: {
      //   isUrl: {
      //     msg: '请输入正确的图片地址'
      //   } 
      // }
    },
    sex:{
      type: DataTypes.INTEGER,
      // allowNull: false,
      validate: {
        // notNull: {
        //   msg: '性别不能为空'
        // },
        // notEmpty: {
        //   msg: '性别不能为空'
        // },
        isIn: {
          args: [[0,1,2]],
          msg: '男性：0，女性：1，保密：2 '
        }
      }
    },
    role: {
      type:DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: '角色不能为空'
        },
        notEmpty: {
          msg: '角色不能为空'
        },
        isIn: {
          args: [[0,100]],
          msg: '管理员：100，普通用户：0 '
        }
      }
    },
    company: DataTypes.STRING,
    introduce: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};