# Quick Start: 酒店评论浏览页面

**Feature**: 酒店评论浏览页面
**Date**: 2026-04-13

## Prerequisites

- Node.js 18+
- pnpm 或 npm
- Insforge MCP 服务器已配置并运行
- enriched_comments.csv 文件

## Step 1: 数据导入

首先将 CSV 数据导入 Insforge 数据库。

```bash
# 运行导入脚本
cd scripts
pnpm import-csv
```

导入脚本会：
1. 读取 `enriched_comments.csv`
2. 创建 `comments` 表
3. 转换数据类型和映射字段
4. 批量插入数据
5. 验证导入结果

**验证导入**:

```bash
# 查询总记录数
pnpm verify-import
```

## Step 2: 启动 Insforge MCP

确保 Insforge MCP 服务器正在运行。

```bash
# 根据你的配置启动 Insforge MCP
# 例如：
pnpm insforge:start
```

## Step 3: 启动前端开发服务器

```bash
cd frontend
pnpm install
pnpm dev
```

访问 `http://localhost:3000` 查看应用。

## Step 4: 测试功能

### 浏览评论列表
- 页面自动加载第一页评论
- 默认按发布日期降序排列

### 筛选功能
- 点击星级筛选（1-5 星）
- 选择房间类型
- 选择旅行类型
- 多个筛选条件会同时生效

### 搜索功能
- 在搜索框输入关键词
- 点击搜索或按 Enter
- 结果高亮显示匹配的关键词

### 查看详情
- 点击任意评论卡片
- 查看完整评论内容
- 点击图片缩略图查看大图
- 点击大图外部区域关闭

### 分页功能
- 使用底部分页控件导航
- 支持点击页码直接跳转

## Development Workflow

### 运行测试

```bash
# 单元测试
cd frontend
pnpm test

# E2E 测试
pnpm test:e2e
```

### 代码检查

```bash
# ESLint
pnpm lint

# TypeScript 检查
pnpm type-check

# 格式化代码
pnpm format
```

### 构建生产版本

```bash
cd frontend
pnpm build
```

## Project Structure

```
.
├── frontend/               # Next.js 前端应用
│   ├── src/
│   │   ├── app/           # App Router 页面
│   │   ├── components/    # React 组件
│   │   ├── lib/           # 工具库
│   │   └── hooks/         # 自定义 Hooks
│   └── package.json
├── scripts/               # 工具脚本
│   └── import-csv.ts      # CSV 导入脚本
├── specs/                 # 功能规格和文档
└── enriched_comments.csv  # 数据源
```

## Common Commands

```bash
# 导入数据
pnpm import-csv

# 启动开发服务器
cd frontend && pnpm dev

# 运行测试
pnpm test

# 构建生产版本
pnpm build

# 类型检查
pnpm type-check

# 代码检查
pnpm lint
```

## Troubleshooting

### 数据导入失败

1. 检查 `enriched_comments.csv` 是否存在
2. 检查 CSV 格式是否正确
3. 检查 Insforge MCP 连接是否正常

### 前端无法连接后端

1. 确认 Insforge MCP 服务器正在运行
2. 检查环境变量配置
3. 查看浏览器控制台错误信息

### 图片无法显示

1. 检查图片路径是否正确
2. 确认图片文件存在
3. 检查 CORS 设置（如果图片在远程服务器）

### 性能问题

1. 检查数据库索引是否正确创建
2. 确认分页功能正常工作
3. 使用浏览器开发者工具分析性能瓶颈

## Next Steps

1. 阅读完整的 [Implementation Plan](./plan.md)
2. 查看 [Data Model](./data-model.md) 了解数据结构
3. 参考 [API 契约](./contracts/comments-api.md) 开发新功能

## Support

如遇问题，请参考：
- 项目 Constitution
- API 文档
- 组件文档（如存在）
