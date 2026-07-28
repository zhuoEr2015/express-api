var express = require('express')
var router = express.Router()
const { Course, Category, User, Chapter} = require('../models')
const { success, failure } = require('../utils/responses')
const { NotFoundError } = require('../utils/errors')

/**
 * 查询课程列表
 */
router.get('/', async (req, res, next) => {
  try {
    const query = req.query
    const currentPage = Math.abs(Number(query.currentPage)) || 1
    const pageSize = Math.abs(Number(query.pageSize)) || 10
    const offset = (currentPage - 1) * pageSize

    if (!query.categoryId) {
      throw new Error('缺少分类ID,查询列表失败')
    }
    const condition = {
      attributes: { exclude: ['CategoryId', 'UserId', 'content'] },
      where: {
        categoryId: query.categoryId,
      },
      order: [['id', 'desc']],
      offset,
      limit: pageSize,
    }
    const { count, rows } = await Course.findAndCountAll(condition)
    console.log(count, rows)
    success(res, '查询课程列表成功', {
      courses: rows,
      pagination: { total: count, currentPage, pageSize },
    })
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 通过id 获取课程详情
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const condition = {
      attributes: { exclude: ['CategoryId', 'UserId', 'content'] },
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name'],
        },
        {
          model: Chapter,
          as: 'chapters',
          attributes: ['id', 'title', 'rank', 'createdAt'],
          order: [
            ['rank', 'asc'],
            ['id', 'desc'],
          ],
        },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'nickname', 'avatar', 'company'],
        },
      ],
    }
    const course = await Course.findByPk(id, condition)
    if (!course) {
      throw new NotFoundError(`ID:${id}的课程不存在`)
    }
    success(res, '查询课程详情成功', { course })
  } catch (error) {
    failure(res, error)
  }
})

module.exports = router
