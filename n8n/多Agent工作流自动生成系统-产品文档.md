# 多Agent工作流自动生成系统 - 产品文档

## 1. 产品概述

### 1.1 产品定位
基于n8n的AI工作流构建器，抽取并构建一个能够根据用户问题自动生成多Agent工作流的智能系统。该系统能够理解用户需求，自动设计并生成包含多个AI Agent协作的复杂工作流。

### 1.2 核心价值
- **零代码工作流生成**：用户只需描述需求，系统自动生成完整的多Agent工作流
- **智能架构设计**：自动识别任务类型，设计合适的Agent协作架构
- **最佳实践集成**：内置n8n的最佳实践知识，确保生成的工作流可靠高效
- **多Agent编排**：支持复杂的多Agent协作模式，实现任务分解和专业化处理

### 1.3 目标用户
- 需要快速构建AI工作流的开发者
- 希望实现复杂任务自动化的企业用户
- 需要多Agent协作场景的研究人员

---

## 2. 技术架构

### 2.1 核心组件抽取

#### 2.1.1 WorkflowBuilderAgent（工作流构建代理）
**位置**：`n8n/packages/@n8n/ai-workflow-builder.ee/src/workflow-builder-agent.ts`

**核心功能**：
- 使用LangGraph管理状态机和工具调用流程
- 维护工作流构建的会话状态
- 协调多个工具的执行顺序
- 处理工作流的增量更新

**关键方法**：
```typescript
- chat(payload: ChatPayload): 处理用户输入，生成工作流
- createWorkflow(): 创建LangGraph状态机
- getState(): 获取当前工作流状态
```

**抽取要点**：
- 保留核心的LangGraph状态机逻辑
- 简化会话管理（如果不需要多用户支持）
- 保留工具调用的并行执行机制

#### 2.1.2 主代理提示系统（Main Agent Prompt）
**位置**：`n8n/packages/@n8n/ai-workflow-builder.ee/src/tools/prompts/main-agent.prompt.ts`

**核心功能**：
- 定义AI如何理解工作流构建任务
- 提供详细的工作流创建序列指导
- 包含多Agent工作流的最佳实践

**关键内容**：
- **工作流创建序列**：分类 → 发现 → 分析 → 创建 → 连接 → 配置 → 验证
- **Agent节点区分**：AI Agent（主节点）vs AI Agent Tool（子节点）
- **多Agent模式**：协调器Agent + 多个专业化Agent Tool

**抽取要点**：
- 保留完整的工作流创建序列指导
- 重点强化多Agent工作流的生成逻辑
- 简化n8n特定的节点类型说明

#### 2.1.3 提示分类链（Prompt Categorization）
**位置**：`n8n/packages/@n8n/ai-workflow-builder.ee/src/chains/prompt-categorization.ts`

**核心功能**：
- 分析用户问题，识别需要的工作流技术
- 支持的技术类型：监控、聊天机器人、内容生成、知识库、数据提取等

**抽取要点**：
- 保留分类逻辑，可以扩展自定义技术类型
- 用于识别是否需要多Agent架构

#### 2.1.4 最佳实践知识库
**位置**：`n8n/packages/@n8n/ai-workflow-builder.ee/src/tools/best-practices/`

**核心功能**：
- 为不同工作流类型提供最佳实践指导
- 包含常见错误和解决方案

**关键文件**：
- `knowledge-base.ts`: 知识库工作流最佳实践
- `content-generation.ts`: 内容生成最佳实践
- `scraping-and-research.ts`: 爬虫和研究最佳实践

**抽取要点**：
- 保留最佳实践文档结构
- 重点抽取多Agent相关的最佳实践

#### 2.1.5 工作流构建工具集
**位置**：`n8n/packages/@n8n/ai-workflow-builder.ee/src/tools/`

**核心工具**：
1. **categorize-prompt.tool.ts**: 分类用户提示
2. **get-best-practices.tool.ts**: 获取最佳实践
3. **node-search.tool.ts**: 搜索可用节点
4. **node-details.tool.ts**: 获取节点详细信息
5. **add-node.tool.ts**: 添加节点到工作流
6. **connect-nodes.tool.ts**: 连接节点
7. **update-node-parameters.tool.ts**: 更新节点参数
8. **validate-workflow.tool.ts**: 验证工作流

**抽取要点**：
- 保留工具的基本结构
- 适配到目标工作流格式（不一定是n8n格式）
- 重点实现多Agent节点的创建和连接逻辑

---

## 3. 多Agent工作流生成流程

### 3.1 整体流程

```
用户问题输入
    ↓
提示分类（识别技术类型）
    ↓
获取最佳实践（确定架构模式）
    ↓
设计多Agent架构
    ├─ 识别是否需要多Agent
    ├─ 设计协调器Agent
    └─ 设计专业化Agent Tools
    ↓
节点发现（搜索需要的节点类型）
    ↓
节点分析（获取节点详细信息）
    ↓
创建工作流
    ├─ 添加协调器Agent
    ├─ 添加专业化Agent Tools
    ├─ 添加语言模型节点
    ├─ 添加输出解析器
    └─ 添加其他必要节点
    ↓
连接节点
    ├─ 主数据流连接
    ├─ AI能力连接（语言模型、工具、解析器）
    └─ Agent Tool到协调器的连接
    ↓
配置节点参数
    ├─ 配置协调器Agent的System Message
    ├─ 配置各Agent Tool的System Message和描述
    ├─ 配置语言模型参数
    └─ 配置输出解析器Schema
    ↓
验证工作流
    ↓
返回生成的工作流
```

### 3.2 多Agent架构设计原则

#### 3.2.1 何时使用多Agent架构
- **任务复杂度高**：需要多个专业领域的知识
- **任务可分解**：可以拆分为独立的子任务
- **需要专业化处理**：不同子任务需要不同的处理策略
- **需要协调和编排**：子任务之间有依赖关系

#### 3.2.2 Agent角色设计
1. **协调器Agent（Orchestrator Agent）**
   - 类型：AI Agent节点（主节点）
   - 职责：
     - 理解整体任务
     - 分解任务为子任务
     - 调用合适的专业化Agent Tool
     - 协调各Agent的输出
     - 整合最终结果

2. **专业化Agent Tool（Specialized Agent Tools）**
   - 类型：AI Agent Tool节点（子节点）
   - 职责：
     - 处理特定领域的子任务
     - 返回结构化结果
     - 通过$fromAI表达式接收参数

#### 3.2.3 连接模式

**主数据流**：
```
Trigger → Workflow Configuration → Orchestrator Agent → Output
```

**AI能力连接**：
```
Language Model → Orchestrator Agent [ai_languageModel]
Agent Tool 1 → Orchestrator Agent [ai_tool]
Agent Tool 2 → Orchestrator Agent [ai_tool]
...
Output Parser → Orchestrator Agent [ai_outputParser]
```

**Agent Tool内部连接**：
```
Language Model → Agent Tool [ai_languageModel]
Output Parser → Agent Tool [ai_outputParser]
```

### 3.3 参考实现：多Agent研究工作流

**位置**：`n8n/packages/@n8n/ai-workflow-builder.ee/evaluations/reference-workflows/multi-agent-research.json`

**架构**：
1. **协调器Agent**：协调研究、事实检查、报告写作、HTML编辑四个步骤
2. **研究Agent Tool**：收集信息
3. **事实检查Agent Tool**：验证信息
4. **报告写作Agent Tool**：生成报告
5. **HTML编辑Agent Tool**：格式化输出

**关键配置**：
- 协调器使用System Message定义任务流程
- 每个Agent Tool有独立的System Message和工具描述
- 使用Structured Output Parser确保输出格式
- 使用$fromAI表达式传递参数

---

## 4. 实现方案

### 4.1 技术栈

**必需依赖**：
- LangChain：Agent框架和工具调用
- LangGraph：状态机和工作流编排
- Zod：Schema验证
- TypeScript：类型安全

**可选依赖**：
- OpenAI/Anthropic：语言模型
- 其他LLM提供商

### 4.2 核心模块设计

#### 4.2.1 工作流状态管理
```typescript
interface WorkflowState {
  messages: Message[];
  workflowJSON: SimpleWorkflow;
  workflowOperations: Operation[];
  workflowContext?: WorkflowContext;
  previousSummary?: string;
}
```

#### 4.2.2 工作流数据结构
```typescript
interface SimpleWorkflow {
  nodes: Node[];
  connections: Connections;
  name: string;
}

interface Node {
  id: string;
  name: string;
  type: string;
  typeVersion: number;
  position: [number, number];
  parameters: Record<string, any>;
}
```

#### 4.2.3 Agent配置
```typescript
interface AgentConfig {
  name: string;
  systemMessage: string;
  toolDescription?: string; // 仅用于Agent Tool
  model: string;
  outputParser?: OutputParserSchema;
}
```

### 4.3 关键实现步骤

#### 步骤1：抽取核心类
1. 复制`WorkflowBuilderAgent`类
2. 简化会话管理（如果不需要多用户）
3. 保留核心的LangGraph状态机逻辑

#### 步骤2：适配工具集
1. 保留工具的基本结构
2. 修改节点类型定义，适配目标格式
3. 实现多Agent特定的工具逻辑：
   - `add_agent_node`: 添加协调器Agent
   - `add_agent_tool`: 添加专业化Agent Tool
   - `connect_agent_tools`: 连接Agent Tools到协调器

#### 步骤3：优化提示系统
1. 保留主代理提示的核心逻辑
2. 强化多Agent工作流的生成指导
3. 添加多Agent架构设计的示例

#### 步骤4：实现多Agent生成逻辑
1. 在提示分类阶段识别多Agent需求
2. 设计Agent架构生成器
3. 实现Agent配置生成逻辑

#### 步骤5：集成最佳实践
1. 抽取多Agent相关的最佳实践
2. 在生成过程中应用最佳实践
3. 添加多Agent特定的验证规则

---

## 5. 使用示例

### 5.1 基本使用

```typescript
import { WorkflowBuilderAgent } from './workflow-builder-agent';
import { ChatOpenAI } from '@langchain/openai';
import { MemorySaver } from '@langchain/langgraph';

// 初始化
const llm = new ChatOpenAI({ modelName: 'gpt-4' });
const checkpointer = new MemorySaver();

const agent = new WorkflowBuilderAgent({
  parsedNodeTypes: nodeTypes,
  llmSimpleTask: llm,
  llmComplexTask: llm,
  checkpointer: checkpointer,
});

// 生成工作流
const stream = agent.chat({
  message: "创建一个多Agent系统，研究AI在医疗领域的应用，生成一份HTML格式的报告",
});

for await (const chunk of stream) {
  console.log(chunk);
}
```

### 5.2 多Agent工作流示例

**用户输入**：
```
"创建一个多Agent工作流，研究AI在医疗领域的应用，验证事实，然后生成一份专业的HTML报告"
```

**系统生成的工作流**：
1. **协调器Agent**
   - System Message: 定义研究、验证、报告生成的流程
   - 工具：研究Agent Tool、事实检查Agent Tool、报告生成Agent Tool

2. **研究Agent Tool**
   - System Message: 专注于收集医疗AI相关信息
   - 输出：结构化研究结果

3. **事实检查Agent Tool**
   - System Message: 验证研究结果的准确性
   - 输出：验证后的事实

4. **报告生成Agent Tool**
   - System Message: 生成专业的HTML报告
   - 输出：HTML格式报告

---

## 6. 扩展和定制

### 6.1 自定义Agent类型
可以通过扩展最佳实践知识库，添加新的Agent类型和模式。

### 6.2 自定义工作流格式
通过适配工具集，可以生成不同格式的工作流（不仅仅是n8n格式）。

### 6.3 集成其他LLM
支持集成其他LLM提供商，只需实现LangChain的BaseChatModel接口。

### 6.4 添加新的工具类型
可以扩展工具集，添加自定义的工具类型。

---

## 7. 注意事项和限制

### 7.1 依赖n8n特定概念
- 节点类型系统
- 连接模式（主连接、AI连接）
- 参数配置方式

**解决方案**：需要抽象化这些概念，使其不依赖n8n。

### 7.2 工作流格式
当前生成的是n8n工作流格式，如果需要其他格式，需要适配。

### 7.3 语言模型要求
需要支持工具调用的语言模型（如GPT-4、Claude等）。

### 7.4 复杂度限制
- 工作流复杂度受LLM上下文窗口限制
- 建议单个工作流不超过20个节点

---

## 8. 未来改进方向

### 8.1 工作流优化
- 自动优化生成的工作流
- 减少不必要的节点
- 优化Agent配置

### 8.2 错误处理
- 增强错误检测和恢复
- 提供更好的错误提示

### 8.3 用户交互
- 支持增量修改
- 支持工作流预览和编辑

### 8.4 性能优化
- 并行工具执行优化
- 缓存机制

---

## 9. 参考资源

### 9.1 n8n源代码
- `n8n/packages/@n8n/ai-workflow-builder.ee/`: AI工作流构建器核心代码
- `n8n/packages/@n8n/nodes-langchain/`: LangChain节点实现
- `n8n/packages/@n8n/ai-workflow-builder.ee/evaluations/reference-workflows/`: 参考工作流示例

### 9.2 关键文件清单
1. `workflow-builder-agent.ts`: 主代理类
2. `main-agent.prompt.ts`: 主代理提示
3. `prompt-categorization.ts`: 提示分类
4. `builder-tools.ts`: 工具集
5. `multi-agent-research.json`: 多Agent参考工作流

### 9.3 相关文档
- n8n AI文档：`https://docs.n8n.io/advanced-ai/`
- LangChain文档：`https://js.langchain.com/`
- LangGraph文档：`https://langchain-ai.github.io/langgraph/`

---

## 10. 总结

本产品文档详细说明了如何从n8n的AI工作流构建器中抽取核心功能，构建一个能够自动生成多Agent工作流的系统。关键要点：

1. **核心组件**：WorkflowBuilderAgent、主代理提示系统、工具集、最佳实践知识库
2. **多Agent架构**：协调器Agent + 专业化Agent Tools
3. **生成流程**：分类 → 设计 → 创建 → 连接 → 配置 → 验证
4. **实现方案**：基于LangChain和LangGraph构建状态机驱动的生成系统

通过合理抽取和适配这些组件，可以构建出一个强大的多Agent工作流自动生成系统。

