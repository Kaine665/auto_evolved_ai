#!/usr/bin/env node

/**
 * 一键启动所有三个项目
 * v01: 后端8000, 前端3000
 * v02: 后端8001, 前端3001
 * v03: 后端8002, 前端3002
 */

import { spawn } from 'child_process';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

// 存储所有子进程
const processes = [];

console.log('🚀 正在启动所有三个项目...\n');

// 检查项目目录
const projects = [
  { name: 'v01', backendPort: 8000, frontendPort: 3000 },
  { name: 'v02', backendPort: 8001, frontendPort: 3001 },
  { name: 'v03', backendPort: 8002, frontendPort: 3002 }
];

// 检查并安装依赖的函数
async function ensureDependencies(projectName, backendDir, frontendDir) {
  const backendNodeModules = path.join(backendDir, 'node_modules');
  const frontendNodeModules = path.join(frontendDir, 'node_modules');
  
  if (!existsSync(backendNodeModules)) {
    console.log(`📦 ${projectName} 后端缺少依赖，正在安装...`);
    await new Promise((resolve, reject) => {
      const install = spawn(npmCmd, ['install'], {
        cwd: backendDir,
        stdio: 'inherit',
        shell: isWindows
      });
      install.on('close', (code) => {
        if (code === 0) {
          console.log(`✅ ${projectName} 后端依赖安装完成\n`);
          resolve();
        } else {
          reject(new Error(`安装失败，退出代码: ${code}`));
        }
      });
      install.on('error', reject);
    });
  }
  
  if (!existsSync(frontendNodeModules)) {
    console.log(`📦 ${projectName} 前端缺少依赖，正在安装...`);
    await new Promise((resolve, reject) => {
      const install = spawn(npmCmd, ['install'], {
        cwd: frontendDir,
        stdio: 'inherit',
        shell: isWindows
      });
      install.on('close', (code) => {
        if (code === 0) {
          console.log(`✅ ${projectName} 前端依赖安装完成\n`);
          resolve();
        } else {
          reject(new Error(`安装失败，退出代码: ${code}`));
        }
      });
      install.on('error', reject);
    });
  }
}

// 检查并安装所有项目的依赖
for (const project of projects) {
  const backendDir = path.join(__dirname, project.name, 'backend');
  const frontendDir = path.join(__dirname, project.name, 'frontend');
  
  if (!existsSync(backendDir) || !existsSync(frontendDir)) {
    console.error(`❌ ${project.name} 目录不完整`);
    continue;
  }
  
  const configFile = path.join(backendDir, 'config.yaml');
  if (!existsSync(configFile)) {
    console.warn(`⚠️  警告: ${project.name}/backend/config.yaml 不存在`);
  }
  
  try {
    await ensureDependencies(project.name, backendDir, frontendDir);
  } catch (error) {
    console.error(`❌ ${project.name} 依赖安装失败:`, error.message);
    process.exit(1);
  }
}

// 启动v01
console.log('🔧 启动 v01 后端服务 (端口8000)...');
const v01Backend = spawn(npmCmd, ['start'], {
  cwd: path.join(__dirname, 'v01', 'backend'),
  stdio: 'inherit',
  shell: isWindows
});
processes.push({ name: 'v01-backend', process: v01Backend });

v01Backend.on('error', (error) => {
  console.error('❌ v01后端启动失败:', error.message);
});

// 等待v01后端启动
await new Promise(resolve => setTimeout(resolve, 3000));

console.log('🎨 启动 v01 前端服务 (端口3000)...');
const v01Frontend = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'v01', 'frontend'),
  stdio: 'inherit',
  shell: isWindows
});
processes.push({ name: 'v01-frontend', process: v01Frontend });

v01Frontend.on('error', (error) => {
  console.error('❌ v01前端启动失败:', error.message);
});

// 等待一下再启动v02
await new Promise(resolve => setTimeout(resolve, 2000));

// 启动v02
console.log('\n🔧 启动 v02 后端服务 (端口8001)...');
const v02Backend = spawn(npmCmd, ['start'], {
  cwd: path.join(__dirname, 'v02', 'backend'),
  stdio: 'inherit',
  shell: isWindows
});
processes.push({ name: 'v02-backend', process: v02Backend });

v02Backend.on('error', (error) => {
  console.error('❌ v02后端启动失败:', error.message);
});

await new Promise(resolve => setTimeout(resolve, 3000));

console.log('🎨 启动 v02 前端服务 (端口3001)...');
const v02Frontend = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'v02', 'frontend'),
  stdio: 'inherit',
  shell: isWindows
});
processes.push({ name: 'v02-frontend', process: v02Frontend });

v02Frontend.on('error', (error) => {
  console.error('❌ v02前端启动失败:', error.message);
});

// 等待一下再启动v03
await new Promise(resolve => setTimeout(resolve, 2000));

// 启动v03
console.log('\n🔧 启动 v03 后端服务 (端口8002)...');
const v03Backend = spawn(npmCmd, ['start'], {
  cwd: path.join(__dirname, 'v03', 'backend'),
  stdio: 'inherit',
  shell: isWindows
});
processes.push({ name: 'v03-backend', process: v03Backend });

v03Backend.on('error', (error) => {
  console.error('❌ v03后端启动失败:', error.message);
});

await new Promise(resolve => setTimeout(resolve, 3000));

console.log('🎨 启动 v03 前端服务 (端口3002)...');
const v03Frontend = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'v03', 'frontend'),
  stdio: 'inherit',
  shell: isWindows
});
processes.push({ name: 'v03-frontend', process: v03Frontend });

v03Frontend.on('error', (error) => {
  console.error('❌ v03前端启动失败:', error.message);
});

// 等待所有服务启动
await new Promise(resolve => setTimeout(resolve, 2000));

console.log('\n\n✅ 所有服务已启动！');
console.log('\n📋 服务地址：');
console.log('   v01: 后端 http://localhost:8000 | 前端 http://localhost:3000');
console.log('   v02: 后端 http://localhost:8001 | 前端 http://localhost:3001');
console.log('   v03: 后端 http://localhost:8002 | 前端 http://localhost:3002');
console.log('\n💡 提示：按 Ctrl+C 停止所有服务\n');

// 处理退出信号
const cleanup = () => {
  console.log('\n\n🛑 正在停止所有服务...');
  processes.forEach(({ name, process }) => {
    try {
      process.kill();
      console.log(`   已停止: ${name}`);
    } catch (error) {
      // 忽略错误
    }
  });
  setTimeout(() => {
    process.exit(0);
  }, 1000);
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

