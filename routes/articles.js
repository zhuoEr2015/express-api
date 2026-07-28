var express = require('express')
var router = express.Router()
const { Course, Category, User, Chapter,Article } = require('../models')
const { success, failure } = require('../utils/responses')
const { NotFoundError } = require('../utils/errors')

/**
 * 查询文章列表
 * 
 */
router.get('/', async (req, res) => { 
  try { 
    const query = req.query
    const currentPage = Math.abs(Number(query.currentPage)) || 1
    const pageSize = Math.abs(Number(query.pageSize)) || 10
    const offset = (currentPage - 1) * pageSize
    const condition = {
      attributes: { exclude: ['content'] },
      where: {},
      order: [['id', 'desc']],
      offset,
      limit: pageSize,
    }
    const { count, rows } = await Article.findAndCountAll(condition)
    success(res, {
      articles: rows,
      pagination:{
        total:count,
        currentPage,
        pageSize
      },
    })
  } catch (error) {
    failure(res, error)
  }
})

/**
 * 文章详情
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const article = await Article.findByPk(id)
    if (!article) {
      throw new NotFoundError('文章不存在')
    }
    success(res, '查询文章详情成功', { article })
  } catch (error) {
    failure(res, error)
  }
})



module.exports = router