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
    req.userId = userId
    // 继续执行
    next()
  } catch (error) {
    failure(res, error)
  }
}
