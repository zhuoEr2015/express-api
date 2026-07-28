# 配置环境变量
将 .env 文件放在项目根目录下，然后运行 npm run dev
POST 为服务端口，
# 生成密钥

#配置数据库
- docker 容器运行
```
docker-compose up -d
```
- 自行安装MySQL config/config.js 修改数据库配置
```
"development": {
  "username": "root",
  "password": "<PASSWORD>",
}
```
# 安装与运行
```
npm i
# 创建数据库
npx sequelize-cli db:create --charset utr8mb4 --collate utf8mb4_general_ci

# 运行迁移，自动建表
npx sequelize-cli db:migrate
# 运行种子文件
npx sequelize-cli db:seed:all
# 运行项目
npm run start
```
# 管理员账号
```
admin
123123
```