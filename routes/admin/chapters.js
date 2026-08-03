var express = require('express')
var router = express.Router()
// 引入模型
const { Chapter, Course } = require('../../models')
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

    if (!query.courseId) {
      throw new NotFoundError(`ID:${query.courseId} 课程不存在`)
    }
    const condition = {
      ...(await getCondition()),
      where: {},
      order: [
        ['rank', 'ASC'],
        ['id', 'ASC'],
      ],
      limit: pageSize,
      offset,
    }
    condition.where.courseId = {
      [Op.eq]: query.courseId,
    }
    if (query.title) {
      condition.where.title = {
        [Op.like]: `%${query.title}`,
      }
    }
    // const chapters = await Chapter.findAll(condition)
    const { count, rows } = await Chapter.findAndCountAll(condition)
    success(res, '获取章节列表成功', {
      chapters: rows,
      pagination: { currentPage, pageSize, total: count },
    })
  } catch (error) {
    failure(res, error)
  }
})
// 通过id 获取章节详情
router.get('/:id', async function (req, res, next) {
  try {
    const chapter = await getChapter(req)
    success(res, '获取章节详情成功', { chapter })
  } catch (error) {
    failure(res, error)
  }
})
// 创建章节
router.post('/', async function (req, res, next) {
  try {
    const body = filterBody(req.body)
    const chapter = await Chapter.create(body)
    // 章节创建成功后，更新课程的章节数
    await Course.increment('chapterCount', {
      where: {
        id: chapter.courseId,
      },
    })
    success(res, '创建章节成功', { chapter }, 201)
  } catch (error) {
    failure(res, error)
  }
})
// 删除章节
router.delete('/:id', async function (req, res, next) {
  try {
    const chapter = await getChapter(req)
    await chapter.destroy()
    // 删除章节成功后，更新课程的章节数
    await Course.decrement('chapterCount', {
      where: {
        id: chapter.courseId,
      },
    })
    success(res, '删除章节成功')
  } catch (error) {
    failure(res, error)
  }
})
// 修改章节
router.put('/:id', async function (req, res, next) {
  try {
    const chapter = await getChapter(req)
    const body = filterBody(req.body)
    await chapter.update(body)
    success(res, '修改章节成功')
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 公共方法：关联课程数据
 */
function getCondition() {
  return {
    attributes: { exclude: ['CourseId'] },
    include: [
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'name'],
      },
    ],
  }
}
/**
 * 公共方法：查询当前章节
 */
async function getChapter(req) {
  const { id } = req.params
  console.log('id', id)
  const condition = getCondition()
  const chapter = await Chapter.findByPk(id, condition)
  console.log('chapter', chapter)

  if (!chapter) {
    throw new NotFoundError(`ID:${id} 章节不存在`)
  }
  return chapter
}
/**
 * 白名单过滤
 */
function filterBody(body) {
  const whiteList = ['courseId', 'title', 'content', 'video', 'rank']
  const result = {}
  for (const key in body) {
    if (whiteList.includes(key)) {
      result[key] = body[key]
    }
  }
  return result
}

module.exports = router
