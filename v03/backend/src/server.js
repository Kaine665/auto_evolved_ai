import express from 'express';
import cors from 'cors';
import comparisonRoutes from './routes/comparison.js';
import { getServerConfig } from './config/index.js';

const app = express();
const serverConfig = getServerConfig();
const PORT = serverConfig.port || 8002;

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/comparison', comparisonRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    version: 'v03',
    description: 'AI实现逻辑对比系统'
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 v03对比系统运行在 http://localhost:${PORT}`);
  console.log(`📝 对比v01和v02的静态实现逻辑和动态对话结果`);
  console.log(`\n⚠️  请确保v01运行在端口8000，v02运行在端口8001`);
});

