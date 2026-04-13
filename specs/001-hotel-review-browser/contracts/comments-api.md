# Comments API 契约

**Feature**: 酒店评论浏览页面
**Date**: 2026-04-13
**Backend**: Insforge MCP

## Overview

通过 Insforge MCP 提供评论数据的查询接口，前端使用这些接口获取评论列表和详情。

## Types

### Comment

```typescript
interface Comment {
  id: string;
  comment: string;
  images: string[];
  score: number;
  star: number;
  publish_date: string;  // ISO 8601 格式
  room_type: string | null;
  fuzzy_room_type: string | null;
  travel_type: string | null;
  comment_len: number;
  log_comment_len: number;
  useful_count: number;
  log_useful_count: number;
  review_count: number;
  log_review_count: number;
  quality_score: number;
  categories: string[];
  category1: string | null;
  category2: string | null;
  category3: string | null;
  created_at: string;  // ISO 8601 格式
  updated_at: string;  // ISO 8601 格式
}
```

### FilterParams

```typescript
interface FilterParams {
  star?: number;           // 星级筛选 (1-5)
  roomType?: string;       // 房间类型筛选
  travelType?: string;     // 旅行类型筛选
  category1?: string;      // 分类1筛选
  keyword?: string;        // 关键词搜索（评论内容）
}
```

### PaginationParams

```typescript
interface PaginationParams {
  page: number;            // 页码，从 1 开始
  pageSize: number;        // 每页数量，默认 20
}
```

### SortParams

```typescript
interface SortParams {
  sortBy: 'publish_date' | 'created_at';  // 排序字段
  sortOrder: 'asc' | 'desc';              // 排序方向
}
```

### GetCommentsParams

```typescript
interface GetCommentsParams extends FilterParams, PaginationParams, SortParams {}
```

### GetCommentsResponse

```typescript
interface GetCommentsResponse {
  data: Comment[];
  total: number;          // 总记录数
  page: number;           // 当前页码
  pageSize: number;       // 每页数量
  totalPages: number;     // 总页数
}
```

### GetCommentDetailParams

```typescript
interface GetCommentDetailParams {
  id: string;             // 评论 ID
}
```

### GetCommentDetailResponse

```typescript
interface GetCommentDetailResponse extends Comment {}
```

## API Methods

### getComments

获取评论列表，支持筛选、搜索、分页和排序。

**请求参数**:

```typescript
{
  page?: number;          // 可选，默认 1
  pageSize?: number;      // 可选，默认 20，最大 100
  star?: number;          // 可选，1-5
  roomType?: string;      // 可选
  travelType?: string;    // 可选
  category1?: string;     // 可选
  keyword?: string;       // 可选
  sortBy?: 'publish_date' | 'created_at';  // 可选，默认 'publish_date'
  sortOrder?: 'asc' | 'desc';              // 可选，默认 'desc'
}
```

**响应**:

```typescript
{
  data: Comment[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
```

**行为说明**:
- 默认按 `publish_date` 降序排列
- 多个筛选条件为 AND 关系
- `keyword` 搜索在 `comment` 字段中模糊匹配
- 如果 `page` 超出范围，返回最后一页或空数组
- 如果没有匹配的记录，`data` 为空数组，`total` 为 0

### getCommentDetail

获取单条评论的详细信息。

**请求参数**:

```typescript
{
  id: string;
}
```

**响应**:

```typescript
Comment
```

**行为说明**:
- 如果 ID 不存在，返回 null 或抛出错误
- 返回完整的评论信息

## Error Handling

### 错误响应格式

```typescript
interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: any;
  };
}
```

### 错误码

| 错误码 | 说明 | HTTP 状态码 |
|--------|------|-------------|
| INVALID_PARAMS | 参数验证失败 | 400 |
| NOT_FOUND | 评论不存在 | 404 |
| DATABASE_ERROR | 数据库错误 | 500 |
| INTERNAL_ERROR | 内部错误 | 500 |

## Performance Requirements

- `getComments` 响应时间 < 500ms (p95)
- `getCommentDetail` 响应时间 < 200ms (p95)
- 支持并发查询，无锁冲突

## Rate Limiting

暂无限制（内部应用）。

## Caching Strategy

建议在客户端实现缓存：
- 列表查询缓存 30 秒
- 详情查询缓存 5 分钟

## Examples

### Example 1: 获取第一页评论

```typescript
const result = await getComments({
  page: 1,
  pageSize: 20
});

// 返回：
// {
//   data: [...],
//   total: 1234,
//   page: 1,
//   pageSize: 20,
//   totalPages: 62
// }
```

### Example 2: 筛选 5 星评论

```typescript
const result = await getComments({
  star: 5,
  page: 1,
  pageSize: 20
});
```

### Example 3: 搜索关键词

```typescript
const result = await getComments({
  keyword: "房间",
  page: 1,
  pageSize: 20
});
```

### Example 4: 复合筛选

```typescript
const result = await getComments({
  star: 4,
  roomType: "豪华房",
  travelType: "商务出行",
  page: 1,
  pageSize: 20
});
```

### Example 5: 获取评论详情

```typescript
const comment = await getCommentDetail({
  id: "68027895e3c98b0941765706"
});
```
