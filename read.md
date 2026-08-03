# nodemon 监听工具
- npm i nodemon
# SQL 操作
## INSERT 插入
--  insert 增加
```
INSERT INTO Articles (title,content) VALUES ('将进酒','天生我材必有用，千金散尽还复来'); 
```
-- 插入多个
``` 
INSERT INTO Articles (title,content) VALUES ('将进酒','天生我材必有用，千金散尽还复来'),('梦游天姥吟留别','安能摧眉折腰事权贵，使我不得开心颜'),('行路难','长风破浪会有时，直挂云帆济沧海'),('将进酒','人生得意须尽欢，莫使金樽空对月。天生我材必有用，千金散尽还复来'),('望庐山瀑布','飞流直下三千尺，疑是银河落九天'); 
```
## update 修改
```
UPDATE `Articles` SET `title`='黄河楼送孟浩然之广', `content`='故人西辞黄鹤楼，烟花三月下扬州' WHERE `id` =1 ;
```
## delete 删除
```
DELETE FROM `Articles` WHERE `id` = 7;
```
## select 查询
```
SELECT * FROM `Articles` WHERE `id` = 2; 
SELECT * FROM `Articles` WHERE `id` >2 ORDER BY `id` DESC;

SELECT * FROM `Articles` WHERE `id` >2 ORDER BY `id` ASC;
```

## 模糊搜索
```
SELECT * FROM `Articles` WHERE `title` LIKE '%将%';
```
## 分页
```
SELECT * FROM `Articles` LIMIT 0 , 10;
<!-- SELECT * FROM `Articles` LIMIT 2 OFFSET 2; -->
```

# Sequelize ORM 
## 安装
```
npm i -g sequelize-cli
npm i sequelize mysql2
sequelize init
```
-- migrations 迁移
-- seeders 种子文件 ，测试数据
-- models 模型
## 1.1 创建模型
```
sequelize model:generate --name Article --attributes title:string,content:text
```
## 1.2 创建数据库
```
sequelize db:create
```
## 1.3 同步数据库
```
sequelize db:migrate
<!-- // 回滚迁移 没有数据的情况下  删除之前创建的表 例如Articles 表 -->
sequelize db:migrate:undo
``` 
## 1.4 创建种子文件
```
sequelize seed:generate --name Article
```
## 1.5 同步种子文件
```
<!-- all 种子文件名 -->
sequelize db:seed:all  
sequelize db:seed --seed 20260707095707-article
``` 

## 修改迁移
```
<!--修改user 表增加avatar字段 -->
sequelize migration:create --name add-avatar-to-user
<!-- 修改migrations 中添加字段 -->
<!-- 执行迁移命令 -->
sequelize db:migrate
<!-- user 模型文件修改 -->
<!-- 新建管理员用户 -->
sequelize seed:generate --name user
<!--修改种子文件 -->
<!-- 执行种子文件 -->
 sequelize db:seed --seed 20260713031626-user     
```
# 数据库设计
## 表设计
### 分类表 Categories
```
sequelize model:generate --name Category --attributes name:string,rank:integer
```
- id
- name
- rank 排序 默认1
- description
- created_at
- updated_at
### 课程表 Courses表 
```
sequelize model:generate --name Course --attributes name:string,categoryId:integer,userId:integer,image:string,recommended:boolean,introductory:boolean,content:text,likesCount:integer,chapterCount:integer
```
- id  
- categoryId  分类id     index 索引
- name    index 索引
- userId
- image 课程图片
- recommended 是否推荐   index 索引
- introductory 是否入门课程  index 索引
- content 课程内容
- likesCount 点赞数
- chapterCount 章节数
### 章节表 Chapters
```
sequelize model:generate --name Chapter --attributes courseId:integer,title:string,content:text,video:string,rank:integer
```
- id
- courseId   课程id
- title
- content
- video
- rank 排序 默认1

## 用户表 Users
```
sequelize model:generate --name User --attributes username:string,email:string,password:string,nickname:string,avatar:string,sex:integer,role:integer,company:string,introduce:text
```
- id
- username
- email unique索引
- password   unique索引
- nickname
- avatar
- sex 9 未知 0 男1 女 
- role 用户组 默认0 普通用户 100 管理员 默认 0
- company 公司/学校
- introduce 个人简介

## 点赞表 Likes
```
sequelize model:generate --name Like --attributes userId:integer,courseId:integer
- userId  用户id  index 索引
- courseId 课程id index 索引

```
- id  
- userId  用户id  index 索引
- courseId 课程id index 索引

## 设置表 Settings
```
sequelize model:generate --name Setting --attributes name:string,icp:string,copyright:string
```
- id
- name
- icp
- copyright

# mysql workbench 的使用
- 创建数据库
- 创建用户
- 创建表
- 创建索引
- 创建视图
- 创建存储过程
- 创建函数
- 创建触发器
- 创建存储过程
# bcryptjs 加密
- npm i bcryptjs

# 关联模型


# Echarts 图表
# JWT 管理员登录
- 一、用户发送邮箱、账号、密码
- 二、基础验证
- 三、接收login ， 不接受email 和 username
- 四、 通过login 查询数据库，判断用户是否存在
- 五 、验证密码是否正确
- 六、验证是否是管理员
-  七、使用jwt 的包，生成token
# jsonwebtoken
```
npm i jsonwebtoken
```
# 环境变量 dotenv
```
npm i dotenv
.env env 文件
```
# 中间件

# moment.js 时间格式化
```
npm i moment
```

# CORS 跨域
-- 端口、域名、协议不同， 导致接口跨域 请求失败
-- proxy 配置代理 
-- 服务端配置 代理 nginx 转发
-- cors 跨域
```
npm i cors
```
# 项目部署


# http-errors 
```
npm i http-errors -d
```
# Multer 文件上传
``` 
npm i ali-oss multer multer-aliyun-oss

```
# oss 对象存储
```

ALIYUN_ACCESS_KEY_ID = ''
ALIYUN_ACCESS_KEY_SECRET = ''
ALIYUN_BUCKET = ''
ALIYUN_REGION = ''
```