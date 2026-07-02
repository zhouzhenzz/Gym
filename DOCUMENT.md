# Waterfall 瀑布流组件 — 后端数据契约

## 组件接口

```ts
interface WaterfallItem {
  id: string           // 唯一标识
  imageHeight: number  // 封面图渲染高度 (px)
  title: string        // 卡片标题
  author: string       // 作者名
  avatar: string       // 头像 URL 或颜色值
  likes: number        // 点赞数
  tags: string[]       // 标签列表
}
```

组件使用：

```tsx
<Waterfall items={items} columns={4} gap={14} />
```

---

## 列表接口 `GET /api/feed`

```
GET /api/feed?page=1&size=20
```

### 请求参数

| 参数 | 类型 | 说明 |
|---|---|---|
| `page` | `int` | 页码，从 1 开始 |
| `size` | `int` | 每页条数，默认 20 |

### 返回体

```json
{
  "items": [
    {
      "id": "post_1024",
      "title": "今天练背日，分享一套动作",
      "coverUrl": "https://cdn.xxx.com/img/cover_1024.jpg",
      "coverWidth": 800,
      "coverHeight": 600,
      "authorName": "Fiona",
      "authorAvatar": "https://cdn.xxx.com/avatar/fiona.jpg",
      "likeCount": 328,
      "tags": ["健身", "练背"]
    }
  ],
  "hasMore": true
}
```

### 字段说明

| 字段 | 类型 | 说明 |
|---|---|---|
| `items[].id` | `string` | 帖子唯一 ID |
| `items[].title` | `string` | 标题 |
| `items[].coverUrl` | `string` | 封面图 URL，缺省时前端用渐变色占位 |
| `items[].coverWidth` | `int` | 封面图原始宽度 |
| `items[].coverHeight` | `int` | 封面图原始高度 |
| `items[].authorName` | `string` | 作者昵称 |
| `items[].authorAvatar` | `string` | 作者头像 URL |
| `items[].likeCount` | `int` | 点赞数 |
| `items[].tags` | `string[]` | 标签列表 |
| `hasMore` | `bool` | 是否还有下一页（触底加载用） |

### 前端适配层

前端收到数据后做一次换算：

```
列宽 = (容器宽 - 间距 × (列数 - 1)) / 列数
imageHeight = (coverHeight / coverWidth) × 列宽
```

换算后的 `imageHeight` 传入 `WaterfallItem`，组件直接使用。

---

## 详情接口 `GET /api/feed/:id`

> 待实现，预留。

```
GET /api/feed/:id
```

返回帖子的完整内容（正文、图片列表、评论等）。
