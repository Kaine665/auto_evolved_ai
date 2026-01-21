#!/usr/bin/env node

/**
 * v05: 一键安装脚本
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('📦 开始安装依赖...\n');

// 安装后端依赖
console.log('🔧 安装后端依赖...');
const backendInstall = spawn('npm', ['install'], {
  cwd: path.join(__dirname, 'backend'),
  shell: true,
  stdio: 'inherit'
});

backendInstall.on('close', (code) => {
  if (code !== 0) {
    console.error('❌ 后端依赖安装失败');
    process.exit(1);
  }

  console.log('\n🎨 安装前端依赖（包含React Flow）...');
  const frontendInstall = spawn('npm', ['install'], {
    cwd: path.join(__dirname, 'frontend'),
    shell: true,
    stdio: 'inherit'
  });

  frontendInstall.on('close', (code) => {
    if (code !== 0) {
      console.error('❌ 前端依赖安装失败');
      process.exit(1);
    }

    console.log('\n✅ 所有依赖安装完成！');
    console.log('\n下一步：');
    console.log('1. 配置 backend/config.yaml');
    console.log('2. 运行 npm run init:db 初始化数据库');
    console.log('3. 确保v01运行在端口8000，v02运行在端口8001');
    console.log('4. 运行 npm start 启动服务');
    console.log('\n📊 v05新增：n8n风格节点展示功能');
  });
});

