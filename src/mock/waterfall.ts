import type { WaterfallItem } from '../types/feed'

// ============================================================
// 帖子数据
// ============================================================
const AUTHORS = ['Fiona', '张教练', 'Liam', '运动康复师', 'Mia', 'Eva', 'Ryan']
const AVATARS = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#a29bfe']
const TITLES = [
  '今天练背日，分享一套动作',
  '减脂餐这样吃，一周掉2斤',
  '产后恢复核心训练，第3天',
  '健身前必做的动态热身',
  '哑铃肩部训练全攻略',
  '健身房器械使用教程：龙门架',
  '30天体能挑战，第12天打卡',
  '拉伸放松的正确方式',
  '拳击新手必看',
  'HIIT燃脂训练计划分享',
  '瑜伽基础体式序列',
  '筋膜松解的日常习惯',
  '初学者力量训练指南',
  '早起空腹有氧还犯困？',
  '我的增肌饮食记录',
]

export function generateMock(count: number): WaterfallItem[] {
  return Array.from({ length: count }, (_, i) => {
    const ai = i % AUTHORS.length
    return {
      id: `w${i}`,
      imageHeight: 140 + Math.floor(Math.random() * 180),
      title: TITLES[i % TITLES.length],
      author: AUTHORS[ai],
      avatar: AVATARS[ai],
      likes: Math.floor(Math.random() * 2000),
      tags: ['健身', '训练', '健康'].slice(0, 1 + Math.floor(Math.random() * 3)),
    }
  })
}

// ============================================================
// 评论数据
// ============================================================
export interface MockComment {
  id: string
  author: string
  avatar: string
  content: string
  time: string
  likes: number
}

const COMMENTERS = ['Tom', 'Lisa', '健身达人', '瑜伽爱好者', '小明', '教练A', '王姐']
const COMMENT_AVATARS = ['#fab1a0', '#81ecec', '#74b9ff', '#a29bfe', '#55efc4', '#fd79a8', '#636e72']
const COMMENT_CONTENTS = [
  '这套动作很实用，收藏了！',
  '请教一下，新手能做吗？',
  '练了三天，背明显有感觉',
  '饮食搭配得很科学，学习了',
  '教练好专业，想约课！',
  '看完马上去了健身房',
  '请问这个动作每天做几组合适？',
  '太棒了，分享给朋友了',
  '这个教程太及时了，刚好在找',
  '细节讲得很清楚，点赞',
  '原来这么简单，以前一直做错了',
  '打卡第5天，效果出来了',
  '请问需要配合什么饮食吗？',
  '爱了爱了，每天都在跟练',
  '有没有详细的教学视频？',
]

export function generateComments(_postId: string): MockComment[] {
  const count = 3 + Math.floor(Math.random() * 8)
  return Array.from({ length: count }, (_, i) => {
    const ci = i % COMMENTERS.length
    const h = Math.floor(Math.random() * 24)
    const m = Math.floor(Math.random() * 60)
    return {
      id: `c_${_postId}_${i}`,
      author: COMMENTERS[ci],
      avatar: COMMENT_AVATARS[ci],
      content: COMMENT_CONTENTS[i % COMMENT_CONTENTS.length],
      time: `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`,
      likes: Math.floor(Math.random() * 50),
    }
  })
}
