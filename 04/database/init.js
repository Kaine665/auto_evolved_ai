#!/usr/bin/env node

/**
 * 数据库初始化脚本
 */

import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDatabaseConfig } from '../backend/src/config/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDatabase() {
  console.log('🚀 开始初始化数据库...\n');

  try {
    const dbConfig = getDatabaseConfig();
    
    const connection = await mysql.createConnection({
      host: dbConfig.host || 'localhost',
      port: dbConfig.port || 3306,
      user: dbConfig.user || 'root',
      password: dbConfig.password
    });

    console.log('✅ 已连接到MySQL服务器');

    const dbName = dbConfig.name || 'ai_comparison_db';
    console.log(`📦 创建数据库: ${dbName}...`);
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ 数据库 ${dbName} 已创建或已存在`);

    await connection.query(`USE \`${dbName}\``);

    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('📋 执行数据库表结构...');
    
    const filteredSchema = schema
      .split('\n')
      .filter(line => {
        const trimmed = line.trim().toLowerCase();
        return !trimmed.startsWith('--') && 
               !trimmed.startsWith('create database') &&
               !trimmed.startsWith('use ');
      })
      .join('\n');

    const statements = filteredSchema
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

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

    console.log('✅ 数据库表结构创建完成');

    const [tables] = await connection.query('SHOW TABLES');
    console.log('\n📊 已创建的表:');
    tables.forEach(table => {
      const tableName = Object.values(table)[0];
      console.log(`   - ${tableName}`);
    });

    await connection.end();
    console.log('\n🎉 数据库初始化完成！');
    
  } catch (error) {
    console.error('\n❌ 数据库初始化失败:');
    console.error(`   错误: ${error.message}`);
    process.exit(1);
  }
}

initDatabase();

