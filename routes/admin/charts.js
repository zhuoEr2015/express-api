const express = require('express')
const router = express.Router()

const { User, sequelize } = require('../../models')
const { Op, or } = require('sequelize')
const { success, failure } = require('../../utils/responses')
const { NotFoundError } = require('../../utils/errors')

/**
 *统计用户性别
 */
router.get('/sex', async (req, res, next) => {
  try {
    const male = await User.count({ where: { sex: 0 } })
    const female = await User.count({ where: { sex: 1 } })
    const unknown = await User.count({ where: { sex: 2 } })

    const data = [
      { name: '男', value: male },
      { name: '女', value: female },
      { name: '未知', value: unknown },
    ]
    /*  const users = await User.findAll({
      attributes: [
        'gender',
        [sequelize.fn('count', sequelize.col('gender')), 'count'],
      ],
      group: ['gender'],
    }) */
    success(res, '获取用户性别统计成功', { data })
  } catch (error) {
    failure(res, error)
  }
})
/**
 * 统计每个月用户数量
 * 分组查询
 * {month: ['2023-01', '2023-04'],values:[1,3]}
 * SELECT DATE_FORMAT(`createdAt`, '%Y-%m') AS `month`,
 COUNT(*) AS `values` 
 FROM `Users`
  GROUP BY `month` 
  ORDER BY `month` ASC; 
 */

router.get('/user', async (req, res, next) => {
  try {

   /*  const results = await User.findAll({
      attributes: [
        'createdAt',
        [sequelize.fn('DATE_FORMAT', sequelize.col('createdAt'), '%Y-%m'), 'month'],
        [sequelize.fn('COUNT', '*'), 'values'],
      ],
      group: ['createdAt'], // 按年月分组
      order: [['month', 'ASC']], // 按年月排序
      raw: true,
    }) */

    const [results] = await sequelize.query(`
      SELECT DATE_FORMAT(\`createdAt\`, '%Y-%m') AS \`month\`,
      COUNT(*) AS \`values\` 
      FROM \`Users\`
       GROUP BY \`month\` 
       ORDER BY \`month\` ASC;
    `)
    const data = {
      month: [],
      values: [],
    }
    results.forEach((item) => {
      data.month.push(item.month)
      data.values.push(item.values)
    })
    success(res, '获取用户数量成功', { data })
  } catch (error) {
    failure(res, error)
  }
})
module.exports = router
