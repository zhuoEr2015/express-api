var express = require('express')
var router = express.Router()
const { Op } = require('sequelize')
const { Course, User, Like } = require('../models')
const { success, failure } = require('../utils/responses')
const { NotFoundError, UnauthorizedError } = require('../utils/errors')

/**
 * 点赞、取消点赞
 */

router.post('/', async (req, res, next) => {
  try {
    const userId = req.userId
    const { courseId } = req.body
    const course = await Course.findByPk(courseId)
    if (!course) {
      throw new NotFoundError('课程不存在')
    }
    // 检查课程之前是否已经点赞
    const like = await Like.findOne({
      // where 等价写法
      /* where: {
        [Op.and]: [
          {
            courseId,
          },
          {
            userId,
          },
        ],
      }, */
      where: {
        courseId,
        userId,
      },
    })
    if (!like) {
      await Like.create({
        courseId,
        userId,
      })
      await course.increment('likesCount')
      success(res, '点赞成功')
    } else {
      await like.destroy()
      await course.decrement('likesCount')
      success(res, '取消点赞成功')
    }
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 查询用户点赞的课程
 */
router.get('/', async (req, res, next) => {
  try {
    // 通过课程查询点赞的用户
    /*   const course = await Course.findByPk(1,{
      include:{
        model: User,
        as:'likeUsers'
      }
    })
    success(res, '查询用户点赞的课程成功', { course }) */
    // 通过用户查询点赞的课程
    /* const user = await User.findByPk(req.userId,{
      include:{
        model: Course,  
        as:'likeCourses'
      }
    })
    success(res, '查询用户点赞的课程成功', { user }) */
    // 分页
    const query = req.query
    const currentPage = Math.abs(Number(query.currentPage)) || 1
    const pageSize = Math.abs(Number(query.pageSize)) || 10
    const offset = (currentPage - 1) * pageSize
    // 查询当前用户
    const user = await User.findByPk(req.userId)
    // 查询用户点赞的课程
    const course = await user.getLikeCourses({
      joinTableAttributes: [], // 忽略中间表字段
      attributes: { exclude: ['CategoryId', 'UserId', 'content'] },
      offset,
      limit: pageSize,
      order: [['id', 'desc']],
    })
    // 计算总数
    const count = await user.countLikeCourses()
    success(res, '查询用户点赞的课程成功', {
      course,
      pagination: {
        total: count,
        currentPage,
        pageSize,
      },
    })
  } catch (error) {
    failure(res, error)
  }
})

module.exports = router
