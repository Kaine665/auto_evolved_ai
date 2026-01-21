# AI实现逻辑对比系统 v03

## 项目简介

v03是一个对比分析系统，能够：
- **静态对比**：对比v01和v02的代码实现逻辑和架构设计
- **动态对比**：对比相同问题下两个版本的不同回答和性能表现

## 核心功能

### 1. 静态对比（实现逻辑）

对比v01和v02的：
- 架构设计差异
- 处理流程差异
- 关键文件差异
- 复杂度对比
- API调用次数对比

### 2. 动态对比（对话结果）

对比相同问题下：
- 回答内容相似度
- 响应时间对比
- 回答质量对比
- 综合分析报告

## 技术架构

```
用户问题
  ↓
并行调用v01和v02 API
  ├─ v01 (端口8000)
  └─ v02 (端口8001)
  ↓
静态对比（读取代码）
  ↓
动态对比（分析回答）
  ↓
生成对比报告
```

## 快速开始

### 1. 前置要求

- v01运行在端口 **8000**
- v02运行在端口 **8001**
- MySQL数据库

### 2. 数据库设置

```bash
cd v03
npm run init:db
```

### 3. 配置

创建 `backend/config.yaml`：

```yaml
server:
  port: 8002

database:
  host: localhost
  port: 3306
  user: root
  password: "your_password"
  name: ai_comparison_db
```

### 4. 安装依赖

```bash
npm run install
```

### 5. 启动服务

```bash
npm start
```

前端：`http://localhost:3000`  
后端：`http://localhost:8002`

## 使用说明

1. **输入问题**：在输入框中输入要对比的问题
2. **开始对比**：点击"开始对比"按钮
3. **查看静态对比**：点击"静态对比"标签查看实现逻辑对比
4. **查看动态对比**：对比完成后自动显示动态结果对比

## API接口

### POST /api/comparison/compare

开始对比任务

请求：
```json
{
  "question": "什么是人工智能？"
}
```

响应：
```json
{
  "success": true,
  "taskId": 1,
  "result": {
    "v01Response": {...},
    "v02Response": {...},
    "comparisonResult": {...}
  }
}
```

### GET /api/comparison/static

获取静态对比（实现逻辑）

### GET /api/comparison/tasks/:id

获取对比任务详情

## 数据库结构

- `comparison_tasks` - 对比任务表
- `v01_responses` - v01响应表
- `v02_responses` - v02响应表
- `comparison_results` - 对比结果表

## 注意事项

1. **端口配置**：
   - v01必须运行在端口8000
   - v02必须运行在端口8001
   - v03运行在端口8002

2. **环境变量**（可选）：
   - `V01_API_URL` - v01的API地址（默认：http://localhost:8000）
   - `V02_API_URL` - v02的API地址（默认：http://localhost:8001）

3. **代码路径**：
   - v03需要能够访问v01和v02的源代码目录
   - 确保路径正确：`../../v01` 和 `../../v02`

## 对比维度

### 静态对比
- ✅ 架构设计
- ✅ 处理流程
- ✅ 关键文件
- ✅ 复杂度
- ✅ API调用次数

### 动态对比
- ✅ 回答内容相似度
- ✅ 响应时间
- ✅ 回答质量
- ✅ 综合分析

## 下一步

- [ ] 添加更多对比维度
- [ ] 支持批量对比
- [ ] 导出对比报告
- [ ] 可视化对比图表

