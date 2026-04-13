# Implementation Plan: 酒店评论浏览页面

**Branch**: `001-hotel-review-browser` | **Date**: 2026-04-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-hotel-review-browser/spec.md`

## Summary

基于 enriched_comments.csv 花园酒店住客评论数据集，开发一个评论浏览网页。用户可以浏览、按条件筛选、关键词搜索评论，查看评论详情和图片。使用 Next.js 前端 + Insforge 后端架构，数据存储在 Insforge 数据库中。

**技术方案**：
- 前端：Next.js 14+ (App Router) + TypeScript + Tailwind CSS
- 后端：Insforge MCP 服务器提供数据访问
- 数据库：Insforge 数据库（comments 表）
- 数据导入：CSV 导入脚本，处理数据类型和字段映射

## Technical Context

**Language/Version**:
- 前端：TypeScript 5.x, Next.js 14+
- 后端：Insforge MCP (已配置)

**Primary Dependencies**:
- 前端：Next.js, React, Tailwind CSS, lucide-react
- 后端：Insforge MCP Server

**Storage**: Insforge 数据库

**Testing**:
- 前端：Jest, React Testing Library, Playwright (E2E)
- 后端：Insforge MCP 测试

**Target Platform**: Web 浏览器（桌面和移动端）

**Project Type**: Web Application (前后端分离)

**Performance Goals**:
- 页面首次加载 < 2秒
- 搜索响应 < 3秒
- 筛选响应 < 3秒
- 图片大图打开 < 1秒 (95%)

**Constraints**:
- TypeScript 类型覆盖率 100%
- 响应式设计支持移动端
- 使用现有 Design System（如果有）
- 遵循项目宪法要求（代码质量、测试标准、用户体验一致性、性能需求）

**Scale/Scope**:
- 评论数量：1000-5000 条
- 每页显示：20 条评论
- 预估分页：最多 250 页

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原则 | 状态 | 说明 |
|------|------|------|
| 代码质量 | ✅ 通过 | 使用 TypeScript，ESLint/Prettier，100% 类型覆盖 |
| 测试标准 | ✅ 通过 | 单元测试 + 集成测试 + E2E 测试 |
| 用户体验一致性 | ✅ 通过 | 响应式设计，中文界面，统一 Design System |
| 性能需求 | ✅ 通过 | Next.js 优化，分页加载，图片懒加载 |

## Project Structure

### Documentation (this feature)

```text
specs/001-hotel-review-browser/
├── plan.md              # This file (/speckit.plan command output)
├── spec.md              # Feature specification
├── data-model.md        # Phase 1 output - 数据模型设计
├── quickstart.md        # Phase 1 output - 快速开始指南
├── contracts/           # Phase 1 output - API 契约
│   └── comments-api.md  # Comments API 契约
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
frontend/                          # Next.js 前端应用
├── src/
│   ├── app/
│   │   ├── layout.tsx            # 根布局
│   │   ├── page.tsx              # 评论列表页（主页面）
│   │   ├── comments/
│   │   │   └── [id]/             # 评论详情页（动态路由）
│   │   │       └── page.tsx
│   │   └── api/                  # API Routes（可选，作为 Insforge 代理）
│   ├── components/
│   │   ├── CommentCard.tsx       # 评论卡片组件
│   │   ├── CommentList.tsx       # 评论列表组件
│   │   ├── CommentDetail.tsx     # 评论详情组件
│   │   ├── FilterPanel.tsx       # 筛选面板组件
│   │   ├── SearchBar.tsx         # 搜索栏组件
│   │   ├── Pagination.tsx        # 分页组件
│   │   ├── ImageGallery.tsx      # 图片画廊组件
│   │   ├── ImageViewer.tsx       # 图片查看器（弹窗）组件
│   │   ├── StarRating.tsx        # 星级评分组件
│   │   ├── LoadingSpinner.tsx    # 加载指示器
│   │   └── EmptyState.tsx        # 空状态组件
│   ├── lib/
│   │   ├── insforge-client.ts    # Insforge MCP 客户端封装
│   │   ├── types.ts              # TypeScript 类型定义
│   │   ├── utils.ts              # 工具函数
│   │   └── constants.ts          # 常量定义
│   ├── hooks/
│   │   ├── useComments.ts        # 评论数据 Hook
│   │   ├── useFilters.ts         # 筛选状态 Hook
│   │   └── usePagination.ts      # 分页状态 Hook
│   └── styles/
│       └── globals.css           # 全局样式
├── public/
│   └── images/                   # 图片资源（如果有）
├── package.json
├── tsconfig.json
├── next.config.js
└── tailwind.config.ts

scripts/                           # 数据导入和工具脚本
├── import-csv.ts                  # CSV 数据导入脚本
└── seed-data.ts                   # 数据种子脚本

tests/                             # 测试目录
├── unit/
│   └── utils.test.ts
├── integration/
│   └── comments.test.ts
└── e2e/
    └── comments.spec.ts
```

**Structure Decision**:
采用前后端分离架构，Next.js 作为前端应用，通过 Insforge MCP 访问后端数据。scripts 目录用于数据导入脚本，将 CSV 数据导入 Insforge 数据库。

## Complexity Tracking

> 无宪法违规，无需复杂度跟踪

## Phase 0: Research & Architecture

### 0.1 研究任务

1. **Insforge MCP 集成研究**
   - [ ] 研究 Insforge MCP 的使用方式和 API
   - [ ] 确认数据库连接配置
   - [ ] 确认查询语法和分页支持

2. **数据模型分析**
   - [ ] 分析 enriched_comments.csv 字段结构
   - [ ] 确认 categories 字段的解析逻辑
   - [ ] 设计 comments 表结构

3. **前端技术验证**
   - [ ] 验证 Next.js 14 App Router 的使用
   - [ ] 确认 Design System 可用性
   - [ ] 验证图片懒加载方案

## Phase 1: Design & Contracts

### 1.1 数据模型设计

**Comments 表结构**：

| 字段名 | 类型 | 说明 | 来源 |
|--------|------|------|------|
| id | String | 评论唯一标识 | _id |
| comment | String | 评论内容 | comment |
| images | JSON | 图片数组 | images (Array → JSON) |
| score | Float | 评分 | score |
| star | Integer | 星级 (1-5) | score 映射 |
| publish_date | Date | 发布日期 | publish_date |
| room_type | String | 房间类型 | room_type |
| fuzzy_room_type | String | 模糊房间类型 | fuzzy_room_type |
| travel_type | String | 旅行类型 | travel_type |
| comment_len | Integer | 评论长度 | comment_len |
| log_comment_len | Float | 评论长度对数 | log_comment_len |
| useful_count | Integer | 有用数量 | useful_count |
| log_useful_count | Float | 有用数量对数 | log_useful_count |
| review_count | Integer | 评论数 | review_count |
| log_review_count | Float | 评论数对数 | log_review_count |
| quality_score | Float | 质量分数 | quality_score |
| categories | JSON | 分类数组 | categories (Array → JSON) |
| category1 | String | 分类1 | categories[0] |
| category2 | String | 分类2 | categories[1] |
| category3 | String | 分类3 | categories[2] |
| created_at | DateTime | 创建时间 | 自动生成 |
| updated_at | DateTime | 更新时间 | 自动生成 |

### 1.2 API 契约

**Insforge MCP 查询接口**：

```typescript
// 获取评论列表（分页）
interface GetCommentsParams {
  page?: number;           // 页码，默认 1
  pageSize?: number;       // 每页数量，默认 20
  star?: number;           // 星级筛选 (1-5)
  roomType?: string;       // 房间类型筛选
  travelType?: string;     // 旅行类型筛选
  category1?: string;      // 分类1筛选
  keyword?: string;        // 关键词搜索
  sortBy?: 'publish_date'; // 排序字段
  sortOrder?: 'desc';      // 排序方向
}

interface Comment {
  id: string;
  comment: string;
  images: string[];
  score: number;
  star: number;
  publish_date: string;
  room_type: string;
  fuzzy_room_type: string;
  travel_type: string;
  useful_count: number;
  review_count: number;
  quality_score: number;
  categories: string[];
  category1: string;
  category2: string;
  category3: string;
}

interface GetCommentsResponse {
  data: Comment[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// 获取单条评论详情
interface GetCommentDetailParams {
  id: string;
}

interface CommentDetail extends Comment {
  // 额外的详情字段
}
```

### 1.3 前端架构设计

**组件层次结构**：

```
App (layout.tsx)
└── Page (page.tsx - 评论列表页)
    ├── SearchBar (搜索栏)
    ├── FilterPanel (筛选面板)
    │   ├── StarFilter (星级筛选)
    │   ├── RoomTypeFilter (房间类型筛选)
    │   └── TravelTypeFilter (旅行类型筛选)
    ├── CommentList (评论列表)
    │   └── CommentCard[] (评论卡片)
    └── Pagination (分页)

CommentDetail Page (comments/[id]/page.tsx)
    ├── CommentDetail (评论详情)
    │   ├── CommentHeader (评论头部信息)
    │   ├── CommentContent (评论内容)
    │   └── ImageGallery (图片画廊)
    └── ImageViewer (图片查看器，弹窗)
```

**状态管理**：

- 使用 React Hooks (useState, useEffect, useReducer)
- 全局筛选状态：useFilters Hook
- 分页状态：usePagination Hook
- 数据获取：useComments Hook

## Phase 2: Implementation Tasks

### 2.1 数据导入任务

1. **创建 Insforge 数据库表**
   - [ ] 创建 comments 表及所有字段
   - [ ] 设置索引（id, star, room_type, travel_type, category1, publish_date）
   - [ ] 验证表结构

2. **开发 CSV 导入脚本**
   - [ ] 创建 `scripts/import-csv.ts`
   - [ ] 解析 enriched_comments.csv
   - [ ] 处理数据类型转换：
     - Array 字段 → JSON
     - publish_date → Date
   - [ ] 映射 score 到 star (1-5)
   - [ ] 解析 categories 并提取 category1/2/3
   - [ ] 批量插入 Insforge 数据库
   - [ ] 验证导入数据正确性

### 2.2 后端集成任务

3. **Insforge MCP 客户端封装**
   - [ ] 创建 `frontend/src/lib/insforge-client.ts`
   - [ ] 封装 getComments 查询
   - [ ] 封装 getCommentDetail 查询
   - [ ] 添加错误处理和重试逻辑
   - [ ] 添加类型定义

### 2.3 前端开发任务

4. **项目基础设置**
   - [ ] 配置 Next.js 项目（如需要）
   - [ ] 配置 Tailwind CSS
   - [ ] 配置 TypeScript 严格模式
   - [ ] 配置 ESLint 和 Prettier
   - [ ] 集成 Design System（如可用）

5. **类型定义**
   - [ ] 创建 `frontend/src/lib/types.ts`
   - [ ] 定义 Comment, Filter, Pagination 等类型
   - [ ] 导出 API 响应类型

6. **工具函数**
   - [ ] 创建 `frontend/src/lib/utils.ts`
   - [ ] 实现字符串截断（摘要）
   - [ ] 实现日期格式化
   - [ ] 实现 star 映射显示
   - [ ] 实现 URL 安全处理

7. **自定义 Hooks**
   - [ ] 创建 `frontend/src/hooks/useComments.ts`（评论数据）
   - [ ] 创建 `frontend/src/hooks/useFilters.ts`（筛选状态）
   - [ ] 创建 `frontend/src/hooks/usePagination.ts`（分页状态）

8. **基础组件**
   - [ ] LoadingSpinner 组件
   - [ ] EmptyState 组件
   - [ ] StarRating 组件

9. **搜索和筛选组件**
   - [ ] SearchBar 组件（关键词搜索）
   - [ ] FilterPanel 组件（筛选面板容器）
   - [ ] StarFilter 组件（星级筛选）
   - [ ] RoomTypeFilter 组件（房间类型筛选）
   - [ ] TravelTypeFilter 组件（旅行类型筛选）

10. **评论列表组件**
    - [ ] CommentCard 组件（评论卡片）
    - [ ] CommentList 组件（列表容器）
    - [ ] Pagination 组件（分页控件）

11. **评论详情组件**
    - [ ] CommentDetail 组件（详情容器）
    - [ ] CommentHeader 组件（头部信息）
    - [ ] CommentContent 组件（内容展示）
    - [ ] ImageGallery 组件（图片画廊）
    - [ ] ImageViewer 组件（图片弹窗）

12. **页面开发**
    - [ ] 修改 `frontend/src/app/layout.tsx`（根布局）
    - [ ] 开发 `frontend/src/app/page.tsx`（评论列表页）
    - [ ] 开发 `frontend/src/app/comments/[id]/page.tsx`（评论详情页）

### 2.4 样式和响应式设计

13. **响应式适配**
    - [ ] 移动端布局（< 768px）
    - [ ] 平板布局（768px - 1024px）
    - [ ] 桌面布局（> 1024px）
    - [ ] 图片查看器移动端优化

14. **交互动效**
    - [ ] 悬停效果（按钮、卡片）
    - [ ] 加载动画
    - [ ] 过渡动画（页面切换、弹窗）

### 2.5 测试任务

15. **单元测试**
    - [ ] 工具函数测试
    - [ ] 组件测试（关键组件）
    - [ ] Hooks 测试

16. **集成测试**
    - [ ] Insforge 客户端测试
    - [ ] 评论查询测试
    - [ ] 筛选和搜索测试

17. **E2E 测试**
    - [ ] 浏览评论列表
    - [ ] 筛选功能
    - [ ] 搜索功能
    - [ ] 查看评论详情
    - [ ] 查看图片

### 2.6 优化和部署

18. **性能优化**
    - [ ] 图片懒加载
    - [ ] 代码分割
    - [ ] 缓存策略
    - [ ] 性能监控

19. **文档和部署**
    - [ ] README 更新
    - [ ] 部署配置
    - [ ] 环境变量配置

## Phase 3: Testing & Validation

### 3.1 验收测试

- [ ] 所有 User Stories 验收场景通过
- [ ] 所有 Edge Cases 处理正确
- [ ] 所有 Success Criteria 达标

### 3.2 性能验证

- [ ] 首次加载 < 2秒
- [ ] 搜索响应 < 3秒
- [ ] 筛选响应 < 3秒
- [ ] 图片打开 < 1秒 (95%)

### 3.3 代码质量验证

- [ ] TypeScript 类型覆盖率 100%
- [ ] ESLint 无错误
- [ ] 测试覆盖率 > 80%
- [ ] 符合宪法要求

## Dependencies

### 外部依赖

1. **Insforge MCP Server** - 已配置，需确认连接
2. **enriched_comments.csv** - 数据源文件

### 内部依赖

1. Design System - 需确认可用性
2. 项目宪法 - 代码质量、测试、UX、性能标准

## Risks & Mitigations

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| Insforge MCP 连接问题 | 高 | 提前验证连接，准备降级方案 |
| CSV 数据解析问题 | 中 | 严格测试数据转换逻辑 |
| 性能不达标 | 中 | 优化查询、添加缓存、分页 |
| Design System 不可用 | 低 | 使用基础组件库或自定义样式 |
| 移动端兼容性 | 中 | 充分测试响应式设计 |

## Rollout Plan

1. **Phase 1 (数据准备)**: 执行 CSV 导入，验证数据正确性
2. **Phase 2 (后端集成)**: 完成 Insforge MCP 客户端，测试查询
3. **Phase 3 (核心功能)**: 实现评论列表、筛选、搜索
4. **Phase 4 (详情功能)**: 实现评论详情、图片查看
5. **Phase 5 (优化测试)**: 性能优化、全面测试、部署

## Success Metrics

- 功能完整性：所有 P1、P2 功能实现
- 性能达标：所有 Success Criteria 通过
- 测试覆盖：单元测试 > 80%，集成测试完成，E2E 测试通过
- 代码质量：符合宪法要求
- 用户体验：响应式设计，移动端友好
