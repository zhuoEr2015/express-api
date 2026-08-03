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

# 云服务操作
-- 更新软件包
```
apt update
```
-- 安装软件包
```
apt upgrade -y
```a
-- 安装宝塔面板
```
# www.bt.cn
wget -O install_panel.sh https://download.bt.cn/install/install_panel.sh && sudo bash install_panel.sh ed8484bec
 【云服务器】请在安全组放行 23047 端口
 外网ipv4面板地址: https://59.110.6.67:23047/8862dd5c
 内网面板地址:     https://172.21.1.28:23047/8862dd5c
 username: jwf6acea
 password: d87c75d6
 
-- 上传代码
宝塔面板 终端  
1. 生成密钥 ssh-keygen
2. 添加密钥到github
3. 宝塔-文件  /www/wwwroot/ 目录 -> 终端 克隆
 git clone git@github.com:zhuoEr2015/express-api.git
宝塔面板-数据库 密码 替换 config 中数据库密码
-- 创建数据库
npx sequelize-cli db:create --charset utf8mb4 --collate utf8mb4_general_ci --env production

-- 运行迁移，自动建表
npx sequelize-cli db:migrate --env production

-- 运行种子文件,初始数据
npx sequelize-cli db:seed:all --env production
-- 安装nginx
-- MySql
-- node.js
库
# PM2 部署项目
-- 自定义启动命令
pm2 start ./bin/www

