# v04 快速启动指南

## 一键启动

在 `04` 目录下运行：

```bash
npm start
```

这会自动启动：
- 后端服务（端口 8003）
- 前端服务（端口 3003）

## 手动启动（如果一键启动失败）

### 方式1：分别启动

**终端1 - 启动后端：**
```bash
cd backend
npm start
```

**终端2 - 启动前端：**
```bash
cd frontend
npm run dev
```

### 方式2：使用快捷命令

```bash
# 启动后端
npm run start:backend

# 启动前端（新终端）
npm run start:frontend
```

## 常见问题排查

### 1. 后端连接失败

**症状：** 前端显示 "无法连接到服务器"

**解决方法：**
1. 检查后端是否启动：
   ```bash
   # 检查端口8003是否被占用
   netstat -ano | findstr :8003
   ```

2. 检查后端日志：
   - 查看后端终端是否有错误信息
   - 常见错误：
     - 数据库连接失败 → 检查 `backend/config.yaml` 中的数据库配置
     - 端口被占用 → 修改 `backend/config.yaml` 中的端口号

3. 手动测试后端：
   ```bash
   # 在浏览器访问
   http://localhost:8003/health
   # 应该返回：{"status":"ok","version":"v04",...}
   ```

### 2. 数据库连接失败

**症状：** 后端启动时显示数据库连接错误

**解决方法：**
1. 检查MySQL服务是否运行
2. 检查 `backend/config.yaml` 中的数据库配置：
   ```yaml
   database:
     host: localhost
     port: 3306
     user: root
     password: "你的密码"  # ⚠️ 确保密码正确
     name: ai_comparison_db
   ```

3. 初始化数据库：
   ```bash
   npm run init:db
   ```

### 3. 前端依赖未安装

**症状：** 启动前端时提示模块未找到

**解决方法：**
```bash
cd frontend
npm install
```

### 4. React Flow 相关错误

**症状：** 流程图无法显示

**解决方法：**
1. 确保已安装 reactflow：
   ```bash
   cd frontend
   npm install reactflow
   ```

2. 检查浏览器控制台是否有错误

## 验证服务是否正常

### 后端健康检查
```bash
curl http://localhost:8003/health
# 或浏览器访问：http://localhost:8003/health
```

### 前端访问
浏览器打开：`http://localhost:3003`

### 测试静态对比
1. 点击 "静态对比（流程图）" 标签
2. 应该能看到v01和v02的流程图并排展示

## 端口说明

- **v01**: 端口 8000（需要单独启动）
- **v02**: 端口 8001（需要单独启动）
- **v04后端**: 端口 8003
- **v04前端**: 端口 3003

## 完整启动流程

```bash
# 1. 进入v04目录
cd 04

# 2. 安装所有依赖（首次运行）
npm run install

# 3. 配置数据库（编辑 backend/config.yaml）
# 设置MySQL密码

# 4. 初始化数据库（首次运行）
npm run init:db

# 5. 确保v01和v02已启动
# v01在端口8000，v02在端口8001

# 6. 一键启动v04
npm start
```

## 停止服务

按 `Ctrl+C` 停止所有服务

