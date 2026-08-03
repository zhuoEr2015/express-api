var express = require('express')
var router = express.Router()
// 引入模型
const { Category,Course } = require('../../models')
const { Op, where } = require('sequelize')
const { success, failure } = require('../../utils/responses')
const { NotFoundError } = require('../../utils/errors')

const { Conflict } = require('http-errors')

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
      where:{},
      order: [['rank','asc'],['id', 'asc']], // id 
      limit: pageSize,
      offset,
    }
    if (query.name) {
      // 模糊查询
      condition.where.name = {
        [Op.like]: `%${query.name}%`,
      }
    }
    // const categories = await Category.findAll(condition)
    const { count, rows } = await Category.findAndCountAll(condition)
    success(res, '获取分类列表成功', {
      categories: rows,
      pagination: { currentPage, pageSize, total: count },
    })
  } catch (error) {
    failure(res, error)
  }
})
// 通过id 获取分类详情
router.get('/:id', async function (req, res, next) {
  try {
    const categories = await getCategory(req)
    success(res, '获取分类详情成功', { categories })
  } catch (error) {
    failure(res, error)
  }
})
// 创建分类
router.post('/', async function (req, res, next) {
  try {
    const body = filterBody(req.body)
    const categories = await Category.create(body)
    success(res, '创建分类成功', { categories }, 201)
  } catch (error) {
    failure(res, error)
  }
})
// 删除分类
router.delete('/:id', async function (req, res, next) {
  try {
    const categories = await getCategory(req)
    
    const count = await Course.count({
      where: {
        categoryId: req.params.id,
      },
    })
    console.log('count', count)
    if(count > 0){
      throw new Conflict('该分类下有课程，无法删除')
    }
    await categories.destroy()
    success(res, '删除分类成功')
  } catch (error) {
    failure(res, error)
  }
})
// 修改分类
router.put('/:id', async function (req, res, next) {
  try {
    const categories = await getCategory(req)
    await categories.update(req.body)
    res.json({
      status: 'success',
      message: '修改分类成功',
    })
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 公共方法：查询当前分类
 */
async function getCategory(req) {
  const { id } = req.params
  const condition = {
   includes: [
     {
       model: Course,
       as: 'courses',
     },
   ],
       
  }
  const categories = await Category.findByPk(id, condition)
  if (!categories) {
    throw new NotFoundError(`ID:${id} 分类不存在`)
  }
  return categories
}
/**
 * 白名单过滤
 */
function filterBody(body) {
  const whiteList = ['name', 'rank']
  const result = {}
  for (const key in body) {
    if (whiteList.includes(key)) {
      result[key] = body[key]
    }
  }
  return result
}

module.exports = router
  