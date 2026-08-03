var createError = require('http-errors')
var express = require('express')
var path = require('path')
var cookieParser = require('cookie-parser')
var logger = require('morgan')

// 引入cors 跨域中间件
const cors = require('cors')
// 加载环境变量
require('dotenv').config()

// 引入中间件
const adminAuth = require('./middlewares/admin-auth')
const userAuth = require('./middlewares/user-auth')

//前台路由
var indexRouter = require('./routes/index')
var usersRouter = require('./routes/users')
var categoriesRouter = require('./routes/categories')
var coursesRouter = require('./routes/courses')
var chaptersRouter = require('./routes/chapters')
var articlesRouter = require('./routes/articles')
var settingsRouter = require('./routes/settings')
var authRouter = require('./routes/auth')
var likesRouter = require('./routes/likes')
var searchRouter = require('./routes/search')
var uploadsRouter = require('./routes/uploads')

// admin 后台路由
let adminArticleRouter = require('./routes/admin/articles')
let adminCategoryRouter = require('./routes/admin/categories')
let adminSettingRouter = require('./routes/admin/settings')
let adminUserRouter = require('./routes/admin/users')
let adminCursorRouter = require('./routes/admin/cursors')
let adminChapterRouter = require('./routes/admin/chapters')
let adminChartRouter = require('./routes/admin/charts')
let adminAuthRouter = require('./routes/admin/auth')

var app = express()

// view engine setup
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'jade')

app.use(logger('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, 'public')))

// 引入cors 跨域中间件
app.use(cors())

//前台路由
app.use('/', indexRouter)
app.use('/users', userAuth,usersRouter)
app.use('/categories', categoriesRouter)
app.use('/courses', coursesRouter)
app.use('/chapters', chaptersRouter)
app.use('/articles', articlesRouter)
app.use('/settings', settingsRouter)
app.use('/auth', authRouter)
app.use('/likes', userAuth,likesRouter)
app.use('/search', searchRouter)
app.use('/uploads',userAuth, uploadsRouter)



//后台路由
app.use('/admin/articles', adminAuth, adminArticleRouter)
app.use('/admin/categories', adminAuth, adminCategoryRouter)
app.use('/admin/settings', adminAuth, adminSettingRouter)
app.use('/admin/users', adminAuth, adminUserRouter)
app.use('/admin/cursors', adminAuth, adminCursorRouter)
app.use('/admin/chapters', adminAuth, adminChapterRouter)
app.use('/admin/charts', adminAuth, adminChartRouter)
app.use('/admin/auth', adminAuthRouter)

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404))
})

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message
  res.locals.error = req.app.get('env') === 'development' ? err : {}

  // render the error page
  res.status(err.status || 500)
  res.render('error')
})

module.exports = app
