var express = require('express')
var router = express.Router()
// 引入模型
const { Course,Category,User,Chapter } = require('../../models')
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
      ...await getCondition(),
      order: [['id', 'desc']], // id 降序排列
      limit: pageSize,
      offset,
    }
    if (query.categoryId) {
      // 模糊查询
      condition.where = {
        categoryId: {
          [Op.eq]: query.categoryId,
        },
      }
    }
    if (query.userId) {
      // 模糊查询
      condition.where = {
        userId: {
          [Op.eq]: query.userId,
        },
      }
    }
    if (query.name) {
      // 模糊查询
      condition.where = {
        name: {
          [Op.like]: `%${query.name}%`,
        },
      }
    }
    if (query.recommended) {
      // 模糊查询
      condition.where = {
        recommended: {
          [Op.eq]: query.recommended === 'true',
        },
      }
    }
    if (query.introductory) {
      // 模糊查询
      condition.where = {
        introductory: {
          [Op.eq]: query.introductory === 'true',
        },
      }
    }
    // const cursors = await Course.findAll(condition)
    const { count, rows } = await Course.findAndCountAll(condition)
    success(res, '获取课程列表成功', {
      cursors: rows,
      pagination: { currentPage, pageSize, total: count },
    })
  } catch (error) {
    failure(res, error)
  }
})
// 通过id 获取课程详情
router.get('/:id', async function (req, res, next) {
  try {
    const cursor = await getCursor(req)
    success(res, '获取课程详情成功', { cursor })
  } catch (error) {
    failure(res, error)
  }
})
// 创建课程
router.post('/', async function (req, res, next) {
  try {
    debugger;
    const body = filterBody(req.body)
    body.userId = req.user.id
    const cursor = await Course.create(body)
    success(res, '创建课程成功', { cursor }, 201)
  } catch (error) {
    failure(res, error)
  }
})
// 删除课程
router.delete('/:id', async function (req, res, next) {
  try {
    const cursor = await getCursor(req)
    const count = await Chapter.count({
      where: {
        courseId: req.params.id,
      },
    })
    if(count > 0){
      throw new Error('该课程下有章节，无法删除')
    }
    await cursor.destroy()
    success(res, '删除课程成功')
  } catch (error) {
    failure(res, error)
  }
})
// 修改课程
router.put('/:id', async function (req, res, next) {
  try {
    const cursor = await getCursor(req)
    const body = filterBody(req.body)
    await cursor.update(body)
    success(res, '修改课程成功')
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 公共方法：查询当前课程
 */
async function getCursor(req) {
  const { id } = req.params
  console.log('id', id)
  // 查询条件
  const condition = await getCondition()
  const cursor = await Course.findByPk(id,condition)
  console.log('cursor', cursor)

  if (!cursor) {
    throw new NotFoundError(`ID:${id} 课程不存在`)
  }
  return cursor
}
/**
 * 公共方法：查询过滤关联条件
 */

async function getCondition() {
  return {
    attributes:{exclude:['Category','User']},
    include: [ 
      {
        model: Category,
        attributes: ['id', 'name'], //显示的关联信息
        as: 'category',
      },
      {
        model: User,
        attributes: ['id', 'username', 'nickname'],
        as: 'user',
      },
    ]
  }
}
/**
 * 白名单过滤
 */
function filterBody(body) {
  const whiteList = [
    'categoryId',
    'name',
    // 'userId',
    'image',
    'introductory',
    'recommended',
    'content',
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
