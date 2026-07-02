// ============================================================
// Feed 模块类型定义
// ============================================================

/** 后端返回的原始帖子数据 */
export interface FeedItem {
  id: string
  title: string
  coverUrl: string
  coverWidth: number
  coverHeight: number
  authorName: string
  authorAvatar: string
  likeCount: number
  tags: string[]
}

/** 列表接口请求参数 */
export interface FeedListParams {
  page: number
  size: number
}

/** 列表接口返回体 */
export interface FeedListResponse {
  items: FeedItem[]
  hasMore: boolean
}

/** 前端瀑布流渲染用的数据（imageHeight 已换算） */
export interface WaterfallItem {
  id: string
  imageHeight: number
  imageUrl: string
  title: string
  author: string
  avatar: string
  likes: number
  tags: string[]
}

// ============================================================
// 数据转换工具
// ============================================================

/**
 * 将后端 FeedItem 转为前端 WaterfallItem
 * @param item   后端原始数据
 * @param columnWidth  当前列宽 (px)
 */
export function toWaterfallItem(item: FeedItem, columnWidth: number): WaterfallItem {
  return {
    id: item.id,
    title: item.title,
    author: item.authorName,
    avatar: item.authorAvatar,
    likes: item.likeCount,
    tags: item.tags,
    imageUrl: item.coverUrl,
    imageHeight: Math.round((item.coverHeight / item.coverWidth) * columnWidth),
  }
}

/**
 * 计算当前布局的列宽
 * @param containerWidth  容器总宽 (px)
 * @param columns         列数
 * @param gap             间距 (px)
 */
export function calcColumnWidth(containerWidth: number, columns: number, gap: number): number {
  return (containerWidth - gap * (columns - 1)) / columns
}
