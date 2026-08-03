// const { STATUS_CODES } = require("http");
// import {} from 'http-errors';
const createError = require('http-errors')
/**
 * 请求成功
 */
function success(res, message, data = {}, code = 200) {
  res.status(code).json({
    status: true,
    message,
    data,
  })
}
/**
 *  请求失败
 */
function failure(res, error/* , code = 500 */) {
  let statusCode =500;
  let errors = '服务器错误';
  if(error.name === 'SequelizeValidationError'){
    statusCode = 400;
    errors = error.errors.map((item) => item.message);
  }else if(error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError'){
    statusCode = 401;
    errors = '认证失败';
  }else if(error instanceof createError.HttpError){
    statusCode = error.status;
    errors = error.message;
  }
  res.status(statusCode).json({
    status: false,
    message: error.message,
    errors: Array.isArray(errors) ? errors : [errors],
  })


/*   if (error.name === 'SequelizeValidationError') {
    const errors = error.errors.map((item) => item.message)
    return res.status(400).json({
      status: false,
      message: '请求参数错误',
      error: errors,
    })
  }

  if (error.name === 'BadRequestError') {
    return res.status(400).json({
      status: false,
      message: '请求参数错误',
      error: [error.message],
    })
  }

  if (error.name === 'UnauthorizedError') {
    return res.status(401).json({
      status: false,
      message: '认证失败',
      error: [error.message],
    })
  }
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      status: false,
      message: '认证失败',
      error: ['提交的token错误'],
    })
  }
  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      status: false,
      message: '认证失败',
      error: ['token已过期'],
    })
  }
  if (error.name === 'NotFoundError') {
    return res.status(404).json({
      status: false,
      message: '资源不存在',
      error: [error.message],
    })
  }
  res.status(code).json({
    status: false,
    message: '服务器错误',
    error: [error.message],
  }) */
}
module.exports = {
  success,
  failure,
}
