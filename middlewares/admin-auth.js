const { User } = require('../models')
const { failure } = require('../utils/responses')
const { UnauthorizedError } = require('../utils/errors')
const jwt = require('jsonwebtoken')

module.exports = async (req, res, next) => {
  try {
    // 判断token是否存在，兼容 Authorization 和 token 两种 header
    const authHeader = req.headers.authorization
    const customToken = req.headers.token
    const token = authHeader
      ? (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader)
      : customToken
    if (!token) {
      throw new UnauthorizedError('请登录,当前接口需要认证')
    }
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const { userId } = decoded
    // 获取用户信息
    const user = await User.findByPk(userId)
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
