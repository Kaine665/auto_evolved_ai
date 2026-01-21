#!/usr/bin/env node

/**
 * v03: 一键启动脚本
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 正在启动v03对比系统...\n');

// 启动后端
console.log('🔧 启动后端服务...');
const backend = spawn('npm', ['start'], {
  cwd: path.join(__dirname, 'backend'),
  shell: true,
  stdio: 'inherit'
});

// 等待后端启动
await new Promise(resolve => setTimeout(resolve, 3000));

// 启动前端
console.log('\n🎨 启动前端服务...');
const frontend = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'frontend'),
  shell: true,
  stdio: 'inherit'
});

console.log('\n✅ 服务已启动！');
console.log('📝 后端: http://localhost:8002');
console.log('📝 前端: http://localhost:3002');
console.log('\n⚠️  请确保v01运行在端口8000，v02运行在端口8001\n');

// 处理退出
process.on('SIGINT', () => {
  console.log('\n\n正在关闭服务...');
  backend.kill();
  frontend.kill();
  process.exit();
});

