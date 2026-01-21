# 多Agent工作流生成流程

## 3.1 整体流程

### 流程图

```
用户问题输入
    ↓
提示分类（识别技术类型）
    ├─ 分析用户需求
    ├─ 识别工作流技术（最多5个）
    └─ 计算置信度
    ↓
获取最佳实践（确定架构模式）
    ├─ 根据技术类型获取最佳实践
    ├─ 识别架构模式
    └─ 确定节点选择建议
    ↓
设计多Agent架构
    ├─ 识别是否需要多Agent
    │   ├─ 任务复杂度高？
    │   ├─ 任务可分解？
    │   ├─ 需要专业化处理？
    │   └─ 需要协调编排？
    ├─ 设计协调器Agent
    │   ├─ 定义职责
    │   ├─ 设计System Message
    │   └─ 规划工具调用流程
    └─ 设计专业化Agent Tools
        ├─ 识别子任务
        ├─ 设计每个Agent Tool的职责
        ├─ 定义工具描述
        └─ 设计System Message
    ↓
节点发现（搜索需要的节点类型）
    ├─ 搜索协调器Agent节点
    ├─ 搜索Agent Tool节点
    ├─ 搜索语言模型节点
    ├─ 搜索输出解析器节点
    └─ 搜索其他必要节点
    ↓
节点分析（获取节点详细信息）
    ├─ 获取Agent节点详情
    ├─ 获取Agent Tool节点详情
    ├─ 获取语言模型节点详情
    └─ 获取输出解析器节点详情
    ↓
创建工作流
    ├─ 添加Trigger节点
    ├─ 添加Workflow Configuration节点
    ├─ 添加协调器Agent
    ├─ 添加专业化Agent Tools
    ├─ 添加语言模型节点（为每个Agent）
    ├─ 添加输出解析器（为每个Agent）
    └─ 添加其他必要节点
    ↓
连接节点
    ├─ 主数据流连接
    │   └─ Trigger → Config → Orchestrator → Output
    ├─ AI能力连接
    │   ├─ Language Model → Orchestrator [ai_languageModel]
    │   ├─ Agent Tool 1 → Orchestrator [ai_tool]
    │   ├─ Agent Tool 2 → Orchestrator [ai_tool]
    │   └─ Output Parser → Orchestrator [ai_outputParser]
    └─ Agent Tool内部连接
        ├─ Language Model → Agent Tool [ai_languageModel]
        └─ Output Parser → Agent Tool [ai_outputParser]
    ↓
配置节点参数
    ├─ 配置协调器Agent
    │   ├─ System Message（定义任务流程）
    │   ├─ Text（用户输入）
    │   └─ hasOutputParser（启用输出解析器）
    ├─ 配置各Agent Tool
    │   ├─ Tool Description（工具描述）
    │   ├─ System Message（Agent职责）
    │   ├─ Text（使用$fromAI表达式）
    │   └─ hasOutputParser（启用输出解析器）
    ├─ 配置语言模型
    │   └─ Model选择（如gpt-4o-mini）
    └─ 配置输出解析器
        └─ Schema定义（结构化输出）
    ↓
验证工作流
    ├─ 检查节点连接
    ├─ 检查参数配置
    ├─ 检查Agent配置
    └─ 返回验证结果
    ↓
返回生成的工作流
```

### 关键阶段说明

#### 阶段1：提示分类
- **目的**：理解用户需求，识别需要的工作流技术
- **输出**：技术类型列表（如：SCRAPING_AND_RESEARCH, CONTENT_GENERATION）
- **关键**：准确识别是否需要多Agent架构

#### 阶段2：架构设计
- **目的**：设计多Agent协作架构
- **输出**：Agent角色定义、职责划分、协作流程
- **关键**：合理分解任务，设计清晰的Agent职责

#### 阶段3：节点创建
- **目的**：创建所有必要的节点
- **输出**：完整的工作流节点列表
- **关键**：确保所有Agent都有对应的语言模型和输出解析器

#### 阶段4：节点连接
- **目的**：建立节点间的连接关系
- **输出**：完整的连接图
- **关键**：正确区分主数据流和AI能力连接

#### 阶段5：参数配置
- **目的**：配置每个节点的参数
- **输出**：完整配置的工作流
- **关键**：正确配置System Message和工具描述

## 3.2 多Agent架构设计原则

### 3.2.1 何时使用多Agent架构

#### 判断标准

1. **任务复杂度高**
   - 需要多个专业领域的知识
   - 单个Agent难以完成
   - 示例：研究+验证+报告生成

2. **任务可分解**
   - 可以拆分为独立的子任务
   - 子任务之间有清晰的边界
   - 示例：数据收集 → 数据分析 → 报告生成

3. **需要专业化处理**
   - 不同子任务需要不同的处理策略
   - 需要专业领域的知识
   - 示例：研究需要搜索能力，验证需要事实检查能力

4. **需要协调和编排**
   - 子任务之间有依赖关系
   - 需要按顺序执行
   - 需要整合多个结果
   - 示例：先研究，再验证，最后生成报告

#### 决策流程

```
用户需求
  ↓
分析任务复杂度
  ├─ 简单任务 → 单Agent
  └─ 复杂任务 → 继续分析
      ↓
分析任务可分解性
  ├─ 不可分解 → 单Agent
  └─ 可分解 → 继续分析
      ↓
分析专业化需求
  ├─ 不需要专业化 → 单Agent
  └─ 需要专业化 → 多Agent
      ↓
设计多Agent架构
```

### 3.2.2 Agent角色设计

#### 协调器Agent（Orchestrator Agent）

**类型**：AI Agent节点（主节点）

**职责**：
- 理解整体任务
- 分解任务为子任务
- 调用合适的专业化Agent Tool
- 协调各Agent的输出
- 整合最终结果

**配置要点**：
```typescript
{
  type: "@n8n/n8n-nodes-langchain.agent",
  parameters: {
    text: "={{ $json.userInput }}",
    hasOutputParser: true,
    options: {
      systemMessage: `
        你是协调器，负责协调多个专业化Agent完成任务。
        
        任务流程：
        1. 调用研究Agent Tool收集信息
        2. 调用验证Agent Tool验证信息
        3. 调用报告生成Agent Tool生成报告
        4. 返回最终结果
      `
    }
  }
}
```

#### 专业化Agent Tool（Specialized Agent Tools）

**类型**：AI Agent Tool节点（子节点）

**职责**：
- 处理特定领域的子任务
- 返回结构化结果
- 通过$fromAI表达式接收参数

**配置要点**：
```typescript
{
  type: "@n8n/n8n-nodes-langchain.agentTool",
  parameters: {
    toolDescription: "研究Agent：收集指定主题的相关信息",
    text: "={{ $fromAI('topic') }}",
    hasOutputParser: true,
    options: {
      systemMessage: `
        你是研究专家，专注于收集信息。
        
        任务：
        1. 研究指定主题
        2. 收集相关信息
        3. 返回结构化研究结果
      `
    }
  }
}
```

### 3.2.3 连接模式

#### 主数据流连接

```
Trigger → Workflow Configuration → Orchestrator Agent → Output
```

**说明**：
- 主数据流是工作流的主要执行路径
- 数据从Trigger开始，经过配置，到达协调器，最后输出

#### AI能力连接

**协调器Agent的连接**：
```
Language Model → Orchestrator Agent [ai_languageModel]
Agent Tool 1 → Orchestrator Agent [ai_tool]
Agent Tool 2 → Orchestrator Agent [ai_tool]
...
Output Parser → Orchestrator Agent [ai_outputParser]
```

**Agent Tool的连接**：
```
Language Model → Agent Tool [ai_languageModel]
Output Parser → Agent Tool [ai_outputParser]
```

**说明**：
- AI能力连接是特殊的连接类型
- 用于将能力（语言模型、工具、解析器）连接到Agent
- 不是数据流，而是能力注入

#### 连接规则

1. **主数据流**：使用`main`连接类型
2. **语言模型**：使用`ai_languageModel`连接类型
3. **工具**：使用`ai_tool`连接类型
4. **输出解析器**：使用`ai_outputParser`连接类型
5. **内存**：使用`ai_memory`连接类型（如需要）

## 3.3 参考实现：多Agent研究工作流

### 3.3.1 工作流概述

**位置**：`n8n/packages/@n8n/ai-workflow-builder.ee/evaluations/reference-workflows/multi-agent-research.json`

**功能**：研究指定主题，验证事实，生成HTML格式的报告

### 3.3.2 架构设计

#### Agent角色

1. **协调器Agent（Orchestrator Agent）**
   - 职责：协调整个研究流程
   - System Message：定义4步流程（研究→验证→写作→格式化）

2. **研究Agent Tool（Research Agent Tool）**
   - 职责：收集信息
   - System Message：专注于信息收集
   - 输出：结构化研究结果

3. **事实检查Agent Tool（Fact-Check Agent Tool）**
   - 职责：验证信息
   - System Message：严格验证标准（需要2+独立来源）
   - 输出：验证后的事实

4. **报告写作Agent Tool（Report Writer Agent Tool）**
   - 职责：生成报告
   - System Message：专业写作风格，1000字以内
   - 输出：报告文本

5. **HTML编辑Agent Tool（HTML Editor Agent Tool）**
   - 职责：格式化HTML
   - System Message：专业HTML格式，邮件友好
   - 输出：HTML代码

### 3.3.3 关键配置

#### 协调器Agent配置

```json
{
  "name": "Orchestrator Agent",
  "type": "@n8n/n8n-nodes-langchain.agent",
  "parameters": {
    "text": "={{ $json.researchTopic }}",
    "hasOutputParser": true,
    "options": {
      "systemMessage": "你是协调器，负责协调研究、验证、报告生成和HTML格式化。\n\n任务流程：\n1. 调用研究Agent Tool收集信息\n2. 调用事实检查Agent Tool验证信息\n3. 调用报告写作Agent Tool生成报告\n4. 调用HTML编辑Agent Tool格式化HTML\n5. 返回最终HTML内容"
    }
  }
}
```

#### Agent Tool配置示例

```json
{
  "name": "Research Agent Tool",
  "type": "@n8n/n8n-nodes-langchain.agentTool",
  "parameters": {
    "toolDescription": "收集指定主题的相关信息，返回结构化研究结果",
    "text": "={{ $fromAI('topic') }}",
    "hasOutputParser": true,
    "options": {
      "systemMessage": "你是研究专家，专注于收集信息。\n\n任务：\n1. 研究指定主题\n2. 收集相关信息\n3. 返回结构化研究结果"
    }
  }
}
```

#### 输出解析器配置

```json
{
  "name": "Structured Output Parser - Research",
  "type": "@n8n/n8n-nodes-langchain.outputParserStructured",
  "parameters": {
    "inputSchema": "{\n  \"type\": \"object\",\n  \"properties\": {\n    \"findings\": {\n      \"type\": \"array\",\n      \"items\": {\n        \"type\": \"object\",\n        \"properties\": {\n          \"fact\": {\"type\": \"string\"},\n          \"source\": {\"type\": \"string\"},\n          \"date\": {\"type\": \"string\"}\n        }\n      }\n    }\n  }\n}"
  }
}
```

### 3.3.4 连接结构

```
主数据流：
Manual Trigger → Workflow Configuration → Orchestrator Agent → Send Email

AI能力连接（协调器）：
OpenAI Chat Model → Orchestrator Agent [ai_languageModel]
Research Agent Tool → Orchestrator Agent [ai_tool]
Fact-Check Agent Tool → Orchestrator Agent [ai_tool]
Report Writer Agent Tool → Orchestrator Agent [ai_tool]
HTML Editor Agent Tool → Orchestrator Agent [ai_tool]
Structured Output Parser → Orchestrator Agent [ai_outputParser]

AI能力连接（研究Agent Tool）：
OpenAI Chat Model → Research Agent Tool [ai_languageModel]
Structured Output Parser → Research Agent Tool [ai_outputParser]
```

### 3.3.5 关键设计模式

1. **参数传递**：使用`$fromAI('key')`表达式
2. **结构化输出**：每个Agent都使用输出解析器
3. **独立配置**：每个Agent有独立的语言模型和解析器
4. **清晰职责**：每个Agent的职责明确定义

## 3.4 最佳实践

### 3.4.1 Agent设计

1. **职责单一**：每个Agent只负责一个明确的任务
2. **接口清晰**：使用$fromAI表达式定义清晰的输入接口
3. **输出结构化**：使用输出解析器确保输出格式一致
4. **描述准确**：工具描述要准确反映Agent的功能

### 3.4.2 协调器设计

1. **流程明确**：System Message中明确定义任务流程
2. **步骤清晰**：每个步骤都有明确的输入和输出
3. **错误处理**：考虑错误情况和重试机制
4. **结果整合**：明确定义如何整合各Agent的输出

### 3.4.3 连接设计

1. **主数据流清晰**：主数据流应该简单明了
2. **AI能力连接完整**：确保所有Agent都有必要的语言模型和解析器
3. **避免循环依赖**：确保Agent之间没有循环依赖

## 3.5 总结

多Agent工作流生成流程包括7个关键阶段：提示分类、架构设计、节点发现、节点分析、节点创建、节点连接和参数配置。关键是要正确设计Agent角色、合理连接节点、准确配置参数。

**下一步**：阅读[实现方案文档](./04-实现方案.md)了解如何实现。

