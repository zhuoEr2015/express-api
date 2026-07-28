var express = require('express')
var router = express.Router()
const { Op } = require('sequelize')
const { Course, Category, User, Chapter } = require('../models')
const { success, failure } = require('../utils/responses')
const { NotFoundError ,UnauthorizedError} = require('../utils/errors')
// 解密
const bcrypt = require('bcryptjs')  
// 生成token
const jwt = require('jsonwebtoken')

/**
 * 注册接口
 */
router.post('/sign_up', async (req, res) => {
  try {

    const body = {
      email: req.body.email,
      username: req.body.username,
      password: req.body.password,
      nickname: req.body.nickname,
      sex: 2,
      role: 0,
    }
    const user = await User.create(body)
    delete user.dataValues.password // 删除密码
    success(res, '创建用户成功', { user }, 201)
  } catch (error) {
    failure(res, error)
  }
})

//登录
router.post('/sign_in', async (req, res, next) => {
  try {
    // console.log(crypto.randomBytes(32).toString('hex'));
    const { login, password } = req.body
    if (!login) {
      throw new NotFoundError('邮箱/用户名不能为空')
    }
    if (!password) {
      throw new NotFoundError('密码不能为空')
    }
    const condition = {
      where: {
        [Op.or]: [
          { email: login },
          { username: login },
        ],
      },
    }
    const user = await User.findOne(condition)
    if (!user) {
      throw new NotFoundError('用户不存在')
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      throw new UnauthorizedError('密码错误')
    }

    // 生成token
    const token = jwt.sign({
      userId: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    })
    success(res, '登录成功',{ token })
  } catch (error) {
    failure(res, error)
  }
})
module.exports = router
