#!/usr/bin/env node

/**
 * v04: 一键启动脚本
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 正在启动v04对比系统（流程图可视化）...\n');

let backendProcess = null;
let frontendProcess = null;

// 启动后端
console.log('🔧 启动后端服务...');
backendProcess = spawn('npm', ['start'], {
  cwd: path.join(__dirname, 'backend'),
  shell: true,
  stdio: 'inherit'
});

backendProcess.on('error', (error) => {
  console.error('❌ 后端启动失败:', error.message);
  console.error('请检查：');
  console.error('1. 是否已安装后端依赖：npm run install:backend');
  console.error('2. 配置文件是否正确：backend/config.yaml');
  console.error('3. 数据库是否可访问');
  process.exit(1);
});

backendProcess.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    console.error(`❌ 后端进程异常退出，退出码: ${code}`);
  }
});

// 等待后端启动（增加等待时间）
console.log('⏳ 等待后端服务启动（5秒）...');
await new Promise(resolve => setTimeout(resolve, 5000));

// 检查后端是否启动成功（使用http模块）
try {
  const http = await import('http');
  await new Promise((resolve, reject) => {
    const req = http.get('http://localhost:8003/health', (res) => {
      if (res.statusCode === 200) {
        console.log('✅ 后端服务已成功启动');
        resolve();
      } else {
        console.warn('⚠️  后端服务响应异常，但继续启动前端...');
        resolve();
      }
    });
    req.on('error', () => {
      console.warn('⚠️  无法连接到后端服务，但继续启动前端...');
      console.warn('   如果前端无法连接后端，请检查后端是否正常启动');
      resolve(); // 不阻止前端启动
    });
    req.setTimeout(2000, () => {
      req.destroy();
      console.warn('⚠️  后端健康检查超时，但继续启动前端...');
      resolve();
    });
  });
} catch (error) {
  console.warn('⚠️  无法检查后端状态，但继续启动前端...');
}

// 启动前端
console.log('\n🎨 启动前端服务...');
frontendProcess = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'frontend'),
  shell: true,
  stdio: 'inherit'
});

frontendProcess.on('error', (error) => {
  console.error('❌ 前端启动失败:', error.message);
  console.error('请检查：');
  console.error('1. 是否已安装前端依赖：npm run install:frontend');
  console.error('2. 端口3003是否被占用');
  if (backendProcess) backendProcess.kill();
  process.exit(1);
});

frontendProcess.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    console.error(`❌ 前端进程异常退出，退出码: ${code}`);
  }
});

console.log('\n✅ 服务已启动！');
console.log('📝 后端: http://localhost:8003');
console.log('📝 前端: http://localhost:3003');
console.log('\n⚠️  请确保v01运行在端口8000，v02运行在端口8001');
console.log('📊 v04新增功能：流程图可视化展示');
console.log('\n💡 提示：如果后端连接失败，请检查：');
console.log('   1. 后端服务是否正常启动');
console.log('   2. 数据库配置是否正确（backend/config.yaml）');
console.log('   3. MySQL服务是否运行\n');

// 处理退出
const cleanup = () => {
  console.log('\n\n正在关闭服务...');
  if (backendProcess) {
    backendProcess.kill();
  }
  if (frontendProcess) {
    frontendProcess.kill();
  }
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

