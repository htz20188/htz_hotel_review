# Data Model: Comments

**Feature**: 酒店评论浏览页面
**Date**: 2026-04-13
**Database**: Insforge

## Table: comments

### Schema

| 字段名 | 类型 | 必填 | 默认值 | 说明 | 索引 |
|--------|------|------|--------|------|------|
| id | String | ✅ | - | 评论唯一标识（来自 _id） | PK |
| comment | String | ✅ | - | 评论内容 | - |
| images | JSON | ❌ | [] | 图片数组 | - |
| score | Float | ✅ | - | 评分（原始值） | - |
| star | Integer | ✅ | - | 星级 (1-5)，由 score 映射 | ✅ |
| publish_date | Date | ✅ | - | 发布日期 | ✅ |
| room_type | String | ❌ | - | 房间类型 | ✅ |
| fuzzy_room_type | String | ❌ | - | 模糊房间类型 | - |
| travel_type | String | ❌ | - | 旅行类型 | ✅ |
| comment_len | Integer | ✅ | - | 评论长度（字符数） | - |
| log_comment_len | Float | ✅ | - | 评论长度对数 | - |
| useful_count | Integer | ✅ | 0 | 有用数量 | - |
| log_useful_count | Float | ✅ | - | 有用数量对数 | - |
| review_count | Integer | ✅ | 0 | 评论数 | - |
| log_review_count | Float | ✅ | - | 评论数对数 | - |
| quality_score | Float | ✅ | - | 质量分数 | - |
| categories | JSON | ❌ | [] | 分类数组 | - |
| category1 | String | ❌ | - | 分类1（来自 categories[0]） | ✅ |
| category2 | String | ❌ | - | 分类2（来自 categories[1]） | - |
| category3 | String | ❌ | - | 分类3（来自 categories[2]） | - |
| created_at | DateTime | ✅ | NOW() | 记录创建时间 | ✅ |
| updated_at | DateTime | ✅ | NOW() | 记录更新时间 | - |

### 字段说明

#### star 字段映射规则

将 `score` 字段映射为 1-5 的整数：

```typescript
function mapScoreToStar(score: number): number {
  if (score < 1) return 1;
  if (score > 5) return 5;
  return Math.floor(score);
}
```

#### categories 和 category1/2/3 字段

- `categories` 存储原始分类数组（JSON 格式）
- `category1/2/3` 分别存储前三个分类（String 格式），便于查询

**分类体系**：

| 大类 | 小类 |
|------|------|
| 设施类 | 房间设施、公共设施、餐饮设施 |
| 服务类 | 前台服务、客房服务、退房/入住效率 |
| 位置类 | 交通便利性、周边配套、景观/朝向 |
| 价格类 | 性价比、价格合理性 |
| 体验类 | 整体满意度、安静程度、卫生状况 |

#### images 字段

存储图片 URL 或路径的数组（JSON 格式）：

```json
["image1.jpg", "image2.jpg", "image3.jpg"]
```

### 索引设计

| 索引名 | 字段 | 类型 | 用途 |
|--------|------|------|------|
| idx_id | id | Unique | 主键查询 |
| idx_star | star | B-Tree | 星级筛选 |
| idx_room_type | room_type | B-Tree | 房间类型筛选 |
| idx_travel_type | travel_type | B-Tree | 旅行类型筛选 |
| idx_category1 | category1 | B-Tree | 分类筛选 |
| idx_publish_date | publish_date | B-Tree | 日期排序 |
| idx_created_at | created_at | B-Tree | 创建时间排序 |

### 约束

1. `star` 字段值必须在 1-5 范围内
2. `publish_date` 必须为有效日期
3. `id` 字段唯一

## Relationships

无外键关系，为独立表设计。

## Data Migration

### CSV 导入规则

1. **数据源**: `enriched_comments.csv`

2. **字段映射**:

| CSV 字段 | 表字段 | 转换规则 |
|----------|--------|----------|
| _id | id | 直接映射 |
| comment | comment | 直接映射 |
| images | images | Array → JSON |
| score | score | 直接映射 |
| - | star | Math.floor(score), < 1 → 1 |
| publish_date | publish_date | 字符串 → Date |
| room_type | room_type | 直接映射 |
| fuzzy_room_type | fuzzy_room_type | 直接映射 |
| travel_type | travel_type | 直接映射 |
| comment_len | comment_len | 直接映射 |
| log_comment_len | log_comment_len | 直接映射 |
| useful_count | useful_count | 直接映射 |
| log_useful_count | log_useful_count | 直接映射 |
| review_count | review_count | 直接映射 |
| log_review_count | log_review_count | 直接映射 |
| quality_score | quality_score | 直接映射 |
| categories | categories | Array → JSON |
| categories[0] | category1 | 直接映射 |
| categories[1] | category2 | 直接映射 |
| categories[2] | category3 | 直接映射 |

3. **空值处理**:
   - 可选字段为空时使用默认值
   - 数组字段为空时使用空数组 `[]`

4. **数据验证**:
   - 验证所有必填字段非空
   - 验证日期格式正确
   - 验证 star 范围在 1-5
