# n8n AI工作流构建器 - 抽取内容

本文件夹包含从n8n的AI工作流构建器中抽取的核心代码，用于构建多Agent工作流自动生成系统。

## 文件结构

```
my-n8n/
├── src/
│   ├── workflow-builder-agent.ts      # 主代理类（核心）
│   ├── workflow-state.ts              # 工作流状态定义
│   ├── constants.ts                   # 常量定义
│   ├── errors/                        # 错误类型定义
│   ├── chains/                        # 链式处理
│   │   ├── prompt-categorization.ts   # 提示分类
│   │   ├── workflow-name.ts           # 工作流命名
│   │   └── conversation-compact.ts    # 对话压缩
│   ├── tools/                         # 工具集
│   │   ├── builder-tools.ts           # 工具集合
│   │   ├── prompts/
│   │   │   └── main-agent.prompt.ts   # 主代理提示（重要）
│   │   └── best-practices/            # 最佳实践
│   ├── types/                         # 类型定义
│   ├── utils/                         # 工具函数
│   └── validation/                    # 验证逻辑
└── reference-workflows/               # 参考工作流
    └── multi-agent-research.json      # 多Agent研究工作流示例
```

## 核心文件说明

### 1. workflow-builder-agent.ts
主代理类，使用LangGraph管理状态机和工具调用流程。

### 2. main-agent.prompt.ts
主代理提示系统，包含详细的工作流创建序列指导和多Agent工作流最佳实践。

### 3. prompt-categorization.ts
提示分类链，分析用户问题并识别需要的工作流技术。

### 4. builder-tools.ts
工作流构建工具集，包括节点创建、连接、配置等工具。

### 5. multi-agent-research.json
多Agent研究工作流的参考实现。

## 使用说明

这些文件是从n8n源代码中抽取的，保留了核心功能。在使用时需要注意：

1. 依赖关系：需要安装LangChain、LangGraph等依赖
2. 类型定义：需要n8n-workflow包的类型定义
3. 适配工作：可能需要适配到目标工作流格式

## 下一步

1. 复制核心文件到本目录
2. 创建适配层，抽象n8n特定概念
3. 实现多Agent工作流生成逻辑

