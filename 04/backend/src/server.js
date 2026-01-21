import express from 'express';
import cors from 'cors';
import comparisonRoutes from './routes/comparison.js';
import { getServerConfig } from './config/index.js';

const app = express();
const serverConfig = getServerConfig();
const PORT = serverConfig.port || 8003;

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/comparison', comparisonRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    version: 'v04',
    description: 'AI实现逻辑对比系统 - 流程图可视化',
    timestamp: new Date().toISOString()
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 v04对比系统运行在 http://localhost:${PORT}`);
  console.log(`📝 对比v01和v02的静态实现逻辑和动态对话结果`);
  console.log(`📊 新增功能：流程图可视化`);
  console.log(`\n⚠️  请确保v01运行在端口8000，v02运行在端口8001`);
  console.log(`\n💡 提示：静态对比功能不需要数据库，可以直接使用`);
});

// 错误处理
process.on('uncaughtException', (error) => {
  console.error('未捕获的异常:', error);
  // 不退出进程，让服务器继续运行
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('未处理的Promise拒绝:', reason);
  // 不退出进程，让服务器继续运行
});

