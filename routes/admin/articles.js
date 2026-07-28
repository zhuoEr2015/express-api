var express = require('express')
var router = express.Router()
// 引入模型
const { Article } = require('../../models')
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
      order: [['id', 'desc']], // id 降序排列
      limit: pageSize,
      offset,
    }
    if (query.title) {
      // 模糊查询
      condition.where = {
        title: {
          [Op.like]: `%${query.title}%`,
        },
      }
    }
    // const articles = await Article.findAll(condition)
    const { count, rows } = await Article.findAndCountAll(condition)
    success(res, '获取文章列表成功', {
      articles: rows,
      pagination: { currentPage, pageSize, total: count },
    })
  } catch (error) {
    failure(res, error)
  }
})
// 通过id 获取文章详情
router.get('/:id', async function (req, res, next) {
  try {
    const article = await getArticle(req)
    success(res, '获取文章详情成功', { article })
  } catch (error) {
    failure(res, error)
  }
})
// 创建文章
router.post('/', async function (req, res, next) {
  try {
    const body = filterBody(req.body)
    const article = await Article.create(body)
    success(res, '创建文章成功', { article }, 201)
  } catch (error) {
    failure(res, error)
  }
})
// 删除文章
router.delete('/:id', async function (req, res, next) {
  try {
    const article = await getArticle(req)
    await article.destroy()
    success(res, '删除文章成功')
  } catch (error) {
    failure(res, error)
  }
})
// 修改文章
router.put('/:id', async function (req, res, next) {
  try {
    const article = await getArticle(req)
    console.log('article1111', article)
    await article.update(req.body)
    res.json({
      status: 'success',
      message: '修改文章成功',
    })
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 公共方法：查询当前文章
 */
async function getArticle(req) {
  const { id } = req.params
  console.log('id', id)
  const article = await Article.findByPk(id)
  console.log('article', article)

  if (!article) {
    throw new NotFoundError(`ID:${id} 文章不存在`)
  }
  return article
}
/**
 * 白名单过滤
 */
function filterBody(body) {
  const whiteList = ['title', 'content']
  const result = {}
  for (const key in body) {
    if (whiteList.includes(key)) {
      result[key] = body[key]
    }
  }
  return result
}

module.exports = router
