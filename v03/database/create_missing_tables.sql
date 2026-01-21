-- 创建缺失的表（如果不存在）
-- 注意：请先确保数据库存在，如果使用ai_chat_db，请先执行 USE ai_chat_db;

-- 对比任务表
CREATE TABLE IF NOT EXISTS comparison_tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_question TEXT NOT NULL COMMENT '用户问题',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    status ENUM('pending', 'running', 'completed', 'failed') DEFAULT 'pending',
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- v01响应表
CREATE TABLE IF NOT EXISTS v01_responses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_id INT NOT NULL,
    conversation_id INT COMMENT 'v01的对话ID',
    message_id INT COMMENT 'v01的消息ID',
    content TEXT NOT NULL COMMENT 'v01的回答内容',
    thinking_steps JSON COMMENT 'v01的思考步骤',
    response_time_ms INT COMMENT '响应时间（毫秒）',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES comparison_tasks(id) ON DELETE CASCADE,
    INDEX idx_task_id (task_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- v02响应表
CREATE TABLE IF NOT EXISTS v02_responses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_id INT NOT NULL,
    conversation_id INT COMMENT 'v02的对话ID',
    message_id INT COMMENT 'v02的消息ID',
    content TEXT NOT NULL COMMENT 'v02的综合回答',
    ai_responses JSON COMMENT 'v02的3个AI回答',
    synthesis_reasoning TEXT COMMENT 'v02的综合推理过程',
    response_time_ms INT COMMENT '响应时间（毫秒）',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES comparison_tasks(id) ON DELETE CASCADE,
    INDEX idx_task_id (task_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 对比分析结果表
CREATE TABLE IF NOT EXISTS comparison_results (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_id INT NOT NULL,
    
    -- 静态对比（实现逻辑）
    static_comparison JSON COMMENT '静态实现逻辑对比结果',
    
    -- 动态对比（对话结果）
    dynamic_comparison JSON COMMENT '动态对话结果对比',
    
    -- 综合分析
    analysis_summary TEXT COMMENT '综合分析总结',
    similarity_score DECIMAL(5,2) COMMENT '相似度评分（0-100）',
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES comparison_tasks(id) ON DELETE CASCADE,
    INDEX idx_task_id (task_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

