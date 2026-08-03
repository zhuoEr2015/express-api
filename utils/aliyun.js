const multer = require('multer')
const MAO = require('multer-aliyun-oss')
const OSS = require('ali-oss')
const { BadRequest } = require('http-errors')

const config = {
  region: process.env.ALIYUN_REGION,
  accessKeyId: process.env.ALIYUN_ACCESS_KEY_ID,
  accessKeySecret: process.env.ALIYUN_ACCESS_KEY_SECRET,
  bucket: process.env.ALIYUN_BUCKET,
  // endpoint: 'oss-cn-beijing.aliyuncs.com', // 可选，默认使用 bucket 对应的地域域名
  // secure: true, // 可选，默认使用 https
  // timeout: 60000, // 可选，默认 60 秒
  // maxRetries: 3, // 可选，默认 3 次
}
const client = new OSS(config)
const upload = multer({
  storage: MAO({
    config: config,
    // to set path prefix for files, could be string or function
    // learn more to see multer document.
    destination: 'uploads', // 自定义上传目录
    // filename: ''
  }),
  limits: {
    fileSize: 1024 * 1024 * 10, // 10MB
  },
  fileFilter: function (req, file, cb) {
    // 只允许上传图片
    if (file.mimetype !== 'image/jpeg' && file.mimetype !== 'image/png') {
      cb(new Error('只允许上传图片'))
    } else {
      cb(null, true)
    }
  },
})

// 单文件上传
const singleFileUpload = upload.single('file')

module.exports = {
  config,
  client,
  singleFileUpload,
}
