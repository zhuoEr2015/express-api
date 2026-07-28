const { User } = require('../models')
const { failure } = require('../utils/responses')
const { UnauthorizedError } = require('../utils/errors')
const jwt = require('jsonwebtoken')

module.exports = async (req, res, next) => {
  try {
    // 判断token是否存在
    const token = req.headers.token
    console.log(1111,token)
    if (!token) {
      throw new UnauthorizedError('请登录,当前接口需要认证')
    }
    // const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const { userId } = decoded
    // 获取用户信息
    const user = await User.findByPk(userId)
    console.log(2222,user)
    if (!user) {
      throw new UnauthorizedError('用户不存在')
    }
    // 验证用户角色
    if (user.role !== 100) {
      throw new UnauthorizedError('权限不足')
    }
    req.user = user
    // 继续执行
    next()
  } catch (error) {
    failure(res, error)
  }
}
