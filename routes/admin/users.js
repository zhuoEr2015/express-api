var express = require('express')
var router = express.Router()
// 引入模型
const { User } = require('../../models')
const { Op } = require('sequelize')
const { success, failure } = require('../../utils/responses')
const { NotFoundError } = require('../../utils/errors')

/* GET home page. */
router.get('/', async function (req, res, next) {
  try {
    const query = req.query

    // 分页
    const currentPage = Math.abs(Number(query.currentPage)) || 1
    const pageSize = Math.abs(Number(query.pageSize)) || 10
    //  offset
    const offset = (currentPage - 1) * pageSize

    const condition = {
      where: {},
      order: [['id', 'desc']], // id 降序排列
      limit: pageSize,
      offset,
    }
    if (query.email) {
      // 模糊查询
      condition.where.email = {
        [Op.eq]: query.email,
      }
    }
    if (query.username) {
      // 模糊查询
      condition.where.username = {
        [Op.eq]: query.username,
      }
    }
    if (query.nickname) {
      // 模糊查询
      condition.where.nickname = {
        [Op.like]: `%${query.nickname}%`,
      }
    }
    if (query.role) {
      // 模糊查询
      condition.where.role = {
        [Op.eq]: query.role,
      }
    }
    // const users = await User.findAll(condition)
    const { count, rows } = await User.findAndCountAll(condition)
    success(res, '获取用户列表成功', {
      users: rows,
      pagination: { currentPage, pageSize, total: count },
    })
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 当前登录用户详情
 */
router.get('/me', async function (req, res, next) {
  try {
    const user = req.user
    success(res, '获取当前登录用户详情成功', { user })
  } catch (error) {
    failure(res, error)
  }
})

// 通过id 获取用户详情
router.get('/:id', async function (req, res, next) {
  try {
    const article = await getUser(req)
    success(res, '获取用户详情成功', { article })
  } catch (error) {
    failure(res, error)
  }
})
// 创建用户
router.post('/', async function (req, res, next) {
  try {
    const body = filterBody(req.body)
    const article = await User.create(body)
    success(res, '创建用户成功', { article }, 201)
  } catch (error) {
    failure(res, error)
  }
})
// 删除用户
/* router.delete('/:id', async function (req, res, next) {
  try {
    const article = await getUser(req)
    await article.destroy()
    success(res, '删除用户成功')
  } catch (error) {
    failure(res, error)
  }
}) */
// 修改用户
router.put('/:id', async function (req, res, next) {
  try {
    const article = await getUser(req)
    console.log('article1111', article)
    await article.update(req.body)
    res.json({
      status: 'success',
      message: '修改用户成功',
    })
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 公共方法：查询当前用户
 */
async function getUser(req) {
  const { id } = req.params
  console.log('id', id)
  const article = await User.findByPk(id)
  console.log('article', article)

  if (!article) {
    throw new NotFoundError(`ID:${id} 用户不存在`)
  }
  return article
}
/**
 * 白名单过滤
 */
function filterBody(body) {
  const whiteList = [
    'email',
    'username',
    'password',
    'nickname',
    'avatar',
    'sex',
    'role',
    'company',
    'introduce',
  ]
  const result = {}
  for (const key in body) {
    if (whiteList.includes(key)) {
      result[key] = body[key]
    }
  }
  return result
}

module.exports = router
