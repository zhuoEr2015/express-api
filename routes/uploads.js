var express = require('express')
var router = express.Router()

const { success, failure } = require('../utils/responses')

const { Conflict } = require('http-errors')
const { singleFileUpload } = require('../utils/aliyun.js');

/**
 * 阿里云上传
 */
router.post('/aliyun', async (req, res, next) => {
  try {
    singleFileUpload(req, res, function (err) {
      if (err) {
        // error handler
        console.error(err)
        failure(res, err)
      }
      if (!req.file) {
        return failure(res, new Error('请上传文件'))
      }
      success(res, '上传成功', {
        file: req.file,
      })
    })
  } catch (error) {
    failure(res, error)
  }
})

module.exports = router
