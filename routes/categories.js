var express = require('express')
var router = express.Router()
const { Course, Category, User } = require('../models')
const { success, failure } = require('../utils/responses')

/**
 *查询分类列表
 */

 router.get('/', async (req, res, next) =>{
  try {
    const categories = await Category.findAll({
      order:[['rank','asc'],['id', 'desc']]
    })
    success(res,'查询分类成功',{categories})
  } catch (error) {
    failure(error)
  }
 })

 module.exports = router