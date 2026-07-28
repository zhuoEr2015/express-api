var express = require('express')
var router = express.Router()
// 引入模型
const { Article } = require('../../models')
const { Op } = require('sequelize')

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
    res.json({
      status: 'success',
      data: {
        // articles,
        articles: rows,
        pagination: {
          currentPage,
          pageSize,
          total: count,
        },
      },
      message: '获取文章列表成功',
    })
  } catch (error) {
    res.status(500).json({
      status: false,
      message: '获取文章列表失败',
      error: [error.message],
    })
  }
})
// 通过id 获取文章详情
router.get('/:id', async function (req, res, next) {
  try {
    const condition = {
      where: {
        id: req.params.id,
      },
    }
    // const article = await Article.findOne(condition)
    const article = await Article.findByPk(req.params.id)
    if (article) {
      res.json({
        status: 'success',
        data: {
          article,
        },
        message: '获取文章详情成功',
      })
    } else {
      res.status(404).json({
        status: false,
        message: '文章不存在',
      })
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: '获取文章详情失败',
      error: [error.message],
    })
  }
})
// 创建文章
router.post('/', async function (req, res, next) {
  try {
    // 白名单顾虑
    /*  const body ={
      title:req.body.title,
      content:req.body.content
    }  */
    const body = filterBody(req.body)

    //  1.校验 2.模型验证
    /*  if(body.title === ''){
      return res.status(400).json({
        status: false,
        message: '标题不能为空',
      })
    } */
    // const article = await Article.create(req.body)
    const article = await Article.create(body)
    res.status(201).json({
      status: 'success',
      data: article,
      message: '创建文章成功',
    })
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      const errors = error.errors.map((item) => item.message)
      res.status(400).json({
        status: false,
        message: '请求参数错误',
        error: errors,
      })
    } else {
      res.status(500).json({
        status: false,
        message: '创建文章失败',
        error: [error.message],
      })
    }
  }
})
// 删除文章
router.delete('/:id', async function (req, res, next) {
  try {
    const article = await Article.findByPk(req.params.id)
    if (article) {
      await article.destroy()
      res.json({
        status: 'success',
        message: '删除文章成功',
      })
    } else {
      res.status(404).json({
        status: false,
        message: '文章不存在',
      })
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: '删除文章失败',
      error: [error.message],
    })
  }
})
// 修改文章
router.put('/:id', async function (req, res, next) {
  try {
    const article = await Article.findByPk(req.params.id)

    // 白名单过滤
    const body = filterBody(req.body)
    if (article) {
      // await article.update(req.body)
      await article.update(body)
      res.json({
        status: 'success',
        message: '修改文章成功',
      })
    } else {
      res.status(404).json({
        status: false,
        message: '文章不存在',
      })
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: '修改文章失败',
      error: [error.message],
    })
  }
})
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
