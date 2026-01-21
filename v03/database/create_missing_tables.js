#!/usr/bin/env node

/**
 * 创建缺失的表（comparison_tasks, v01_responses, v02_responses, comparison_results）
 */

import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDatabaseConfig } from '../backend/src/config/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createMissingTables() {
  console.log('🚀 开始创建缺失的表...\n');

  try {
    const dbConfig = getDatabaseConfig();
    
    // 连接到MySQL服务器（不指定数据库）
    const connection = await mysql.createConnection({
      host: dbConfig.host || 'localhost',
      port: dbConfig.port || 3306,
      user: dbConfig.user || 'root',
      password: dbConfig.password
    });

    console.log('✅ 已连接到MySQL服务器');

    // 创建数据库（如果不存在）
    const dbName = dbConfig.name || 'ai_comparison_db';
    console.log(`📦 检查数据库: ${dbName}...`);
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ 数据库 ${dbName} 已创建或已存在`);

    // 选择数据库
    await connection.query(`USE \`${dbName}\``);

    // 读取SQL文件
    const sqlPath = path.join(__dirname, 'create_missing_tables.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    // 执行SQL语句
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--') && !s.toLowerCase().startsWith('use'));

    for (const statement of statements) {
      if (!statement) continue;
      
      try {
        await connection.query(statement);
        const tableMatch = statement.match(/CREATE TABLE.*?IF NOT EXISTS.*?`?(\w+)`?/i) || 
                          statement.match(/CREATE TABLE.*?`?(\w+)`?/i);
        if (tableMatch) {
          console.log(`   ✅ 创建表: ${tableMatch[1]}`);
        }
      } catch (error) {
        if (error.code === 'ER_TABLE_EXISTS_ERROR') {
          const tableMatch = statement.match(/CREATE TABLE.*?IF NOT EXISTS.*?`?(\w+)`?/i) || 
                            statement.match(/CREATE TABLE.*?`?(\w+)`?/i);
          if (tableMatch) {
            console.log(`   ⚠️  表 ${tableMatch[1]} 已存在，跳过`);
          }
        } else {
          console.error(`   ❌ 执行SQL失败: ${error.message}`);
          throw error;
        }
      }
    }

    console.log('\n✅ 表创建完成！');

    // 验证表是否创建成功
    const [tables] = await connection.query('SHOW TABLES');
    console.log('\n📊 已创建的表:');
    tables.forEach(table => {
      const tableName = Object.values(table)[0];
      console.log(`   - ${tableName}`);
    });

    await connection.end();
    
  } catch (error) {
    console.error('\n❌ 创建表失败:');
    console.error(`   错误: ${error.message}`);
    if (error.stack) {
      console.error(`   堆栈: ${error.stack}`);
    }
    process.exit(1);
  }
}

createMissingTables();

