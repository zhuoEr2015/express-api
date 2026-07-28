var express = require('express')
var router = express.Router()
// 引入模型
const { Setting } = require('../../models')
// const { Op } = require('sequelize')
const { success, failure } = require('../../utils/responses')
const { NotFoundError } = require('../../utils/errors')


// 通过id 获取详情
router.get('/', async function (req, res, next) {
  try {
    const setting = await getSetting()
    success(res, '获取系统设置详情成功', { setting })
  } catch (error) {
    failure(res, error)
  }
})


// 更新系统设置
router.put('/', async function (req, res, next) {
  try {
    const setting = await getSetting()
    await setting.update(req.body)
    res.json({
      status: 'success',
      message: '修改系统设置成功',
    })
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 公共方法：查询当前系统设置
 */
async function getSetting() {
  const setting = await Setting.findOne()
  if (!setting) {
    throw new NotFoundError(`系统设置不存在`)
  }
  return setting
}
/**
 * 白名单过滤
 */
function filterBody(req) {
  return{
    name:req.body.name,
    icp:req.body.icp,
    copyright:req.body.copyright,
  }
}

module.exports = router
  