var express = require('express')
var router = express.Router()
const { Course, Category, User, Chapter } = require('../models')
const { success, failure } = require('../utils/responses')
const { NotFoundError } = require('../utils/errors')

/**
 * 章节详情查询
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    /*   const condition = {
      attributes: { exclude: ['CourseId'] },
      include: [
        {
          model: Course,
          as: 'course',
          attributes: ['id', 'name'],
          include: [
            {
              model: User,
              as: 'user',
              attributes: ['id', 'username', 'nickname', 'avatar', 'company'],
            },
          ],
        },
      ],
    } */
    // const chapter = await Chapter.findByPk(id, condition)
    const chapter = await Chapter.findByPk(id, {
      attributes: { exclude: ['CourseId'] },
    })
    if (!chapter) {
      throw new NotFoundError('章节不存在')
    }
    // 通过查询到的章节，去查询关联的课程
    const course = await chapter.getCourse({
      attributes: ['id','name','userId'],
    })
    //在通过课程查询关联的用户
    const user = await course.getUser({
      attributes: ['id', 'username', 'nickname', 'avatar', 'company'],
    })
    //同属于一个课程的左右章节
    const chapters = await Chapter.findAll({
      where: {
        courseId: chapter.courseId,
      },
      attributes: { exclude: ['CourseId', 'content'] },
      order: [
        ['rank', 'asc'],
        ['id', 'desc'],
      ],
    })
    success(res, '查询章节详情成功', { chapter, chapters, course, user })
  } catch (error) {
    failure(res, error)
  }
})

module.exports = router
