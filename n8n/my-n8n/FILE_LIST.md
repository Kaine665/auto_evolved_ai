# 需要复制的文件清单

## 核心文件（已复制）

- ✅ `reference-workflows/multi-agent-research.json` - 多Agent参考工作流
- ✅ `src/constants.ts` - 常量定义
- ✅ `src/chains/prompt-categorization.ts` - 提示分类链

## 待复制的核心文件

### 1. 主代理类
- `src/workflow-builder-agent.ts` - 主代理类（核心）
- `src/workflow-state.ts` - 工作流状态定义

### 2. 错误处理
- `src/errors/index.ts` - 错误类型定义

### 3. 链式处理
- `src/chains/workflow-name.ts` - 工作流命名
- `src/chains/conversation-compact.ts` - 对话压缩

### 4. 工具集
- `src/tools/builder-tools.ts` - 工具集合
- `src/tools/prompts/main-agent.prompt.ts` - 主代理提示（重要）
- `src/tools/add-node.tool.ts` - 添加节点工具
- `src/tools/connect-nodes.tool.ts` - 连接节点工具
- `src/tools/update-node-parameters.tool.ts` - 更新节点参数工具
- `src/tools/validate-workflow.tool.ts` - 验证工作流工具
- `src/tools/categorize-prompt.tool.ts` - 分类提示工具
- `src/tools/get-best-practices.tool.ts` - 获取最佳实践工具
- `src/tools/node-search.tool.ts` - 搜索节点工具
- `src/tools/node-details.tool.ts` - 获取节点详情工具

### 5. 最佳实践
- `src/tools/best-practices/index.ts` - 最佳实践索引
- `src/tools/best-practices/content-generation.ts` - 内容生成最佳实践
- `src/tools/best-practices/scraping-and-research.ts` - 爬虫和研究最佳实践
- `src/tools/best-practices/knowledge-base.ts` - 知识库最佳实践

### 6. 类型定义
- `src/types/categorization.ts` - 分类类型定义
- `src/types/workflow.ts` - 工作流类型定义
- `src/types/tools.ts` - 工具类型定义
- `src/types/index.ts` - 类型导出

### 7. 工具函数
- `src/utils/operations-processor.ts` - 操作处理器
- `src/utils/tool-executor.ts` - 工具执行器
- `src/utils/stream-processor.ts` - 流处理器
- `src/utils/trim-workflow-context.ts` - 工作流上下文修剪

## 说明

由于文件较多且存在依赖关系，建议：
1. 先复制核心文件（workflow-builder-agent.ts, main-agent.prompt.ts）
2. 然后复制依赖的类型定义和工具函数
3. 最后复制最佳实践和工具集

所有文件都位于：`n8n/packages/@n8n/ai-workflow-builder.ee/src/`

