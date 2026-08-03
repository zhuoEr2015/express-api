var express = require('express')
var router = express.Router()
const { Op } = require('sequelize')
const { Course, User, Like } = require('../models')
const { success, failure } = require('../utils/responses')
const { NotFoundError, UnauthorizedError } = require('../utils/errors')


router.get('/',async function (req,rex) {
  try {
    const query = req.query
    const currentPage = Math.abs(Number(query.currentPage)) || 1
    const pageSize = Math.abs(Number(query.pageSize)) || 10
    const offset = (currentPage - 1) * pageSize
    const condition = {
      attributes:{exclude: ['CategoryId','UserId','content']},
      where: {},
      order: [['id', 'desc']],
      limit: pageSize,
      offset,
    }
    if(query.name){
      condition.where.name = {
        [Op.like]: `%${query.name}%`,
      }
    }
    const { count, rows } = await Course.findAndCountAll(condition)
    success(res, '获取课程列表成功', {
      courses: rows,
      pagination: { currentPage, pageSize, total: count },
    })
  } catch (error) {
    failure(res, error)
  }
  
})

module.exports = router