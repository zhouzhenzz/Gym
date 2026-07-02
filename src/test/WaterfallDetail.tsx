import { useParams, useNavigate } from 'react-router-dom'
import { generateMock, generateComments, type MockComment } from '../mock/waterfall'
import type { WaterfallItem } from '../types/feed'
import './WaterfallDetail.css'

const CONTENT_PARAGRAPHS = [
  '今天跟大家分享一下我最新的训练心得。这段时间一直在调整训练节奏，从原来的每天高强度转变为周期化训练，身体反馈非常好。',
  '首先从热身开始，我会花10-15分钟做动态拉伸——肩关节环绕、髋关节激活、核心启动，确保进入正式训练前身体已经准备好。这一步很多人会跳过，但它是预防运动损伤的关键。',
  '训练部分采用了经典的推拉腿三分化——周一推（胸+肩+三头）、周三拉（背+二头）、周五腿。每次控制在60分钟内，强度中等偏高，留出充足的恢复时间。',
  '饮食方面坚持高蛋白中碳水的结构，训练后30分钟内补充快速碳水+乳清蛋白，其余餐次以粗粮、鸡胸、蔬菜为主。不是节食，而是吃对时间和种类。',
  '另外睡眠质量对恢复极其重要。我会保证每天7.5-8小时睡眠，睡前1小时不刷手机，用泡沫轴放松大腿后侧和背部。这些细节加起来，比任何补剂都有效。',
]

export default function WaterfallDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const item: WaterfallItem | undefined = generateMock(50).find(item => item.id === id)
  const comments: MockComment[] = id ? generateComments(id) : []

  if (!item) {
    return (
      <div className="detail-empty">
        <p>帖子不存在</p>
        <button onClick={() => navigate('/test/waterfall')}>返回瀑布流</button>
      </div>
    )
  }

  return (
    <div className="detail-page">
      {/* 封面大图 */}
      <div
        className="detail-cover"
        style={{
          height: 320,
          background: `linear-gradient(135deg, ${item.avatar}, ${item.avatar}88)`,
        }}
      />

      <div className="detail-body">
        {/* 标题 */}
        <h1 className="detail-title">{item.title}</h1>

        {/* 作者 + 点赞 */}
        <div className="detail-meta">
          <div className="detail-author">
            <span
              className="detail-author-avatar"
              style={{ background: item.avatar }}
            />
            <span className="detail-author-name">{item.author}</span>
          </div>
          <div className="detail-likes">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {item.likes >= 1000 ? `${(item.likes / 1000).toFixed(1)}k` : item.likes}
          </div>
        </div>

        {/* 标签 */}
        <div className="detail-tags">
          {item.tags.map(t => (
            <span key={t} className="detail-tag">#{t}</span>
          ))}
        </div>

        {/* 正文 */}
        <div className="detail-content">
          {CONTENT_PARAGRAPHS.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* 分割线 */}
        <div className="detail-divider" />

        {/* 评论标题 */}
        <div className="detail-comment-header">
          <h3>评论</h3>
          <span className="detail-comment-count">{comments.length} 条</span>
        </div>

        {/* 评论列表 */}
        <div className="detail-comments">
          {comments.map(c => (
            <div key={c.id} className="comment-item">
              <span
                className="comment-avatar"
                style={{ background: c.avatar }}
              />
              <div className="comment-body">
                <div className="comment-top">
                  <span className="comment-author">{c.author}</span>
                  <span className="comment-time">{c.time}</span>
                </div>
                <p className="comment-text">{c.content}</p>
                <div className="comment-footer">
                  <span className="comment-likes">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    {c.likes > 0 ? c.likes : '赞'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 返回按钮 */}
        <button className="detail-back" onClick={() => navigate('/test/waterfall')}>
          &lsaquo; 返回瀑布流
        </button>
      </div>
    </div>
  )
}
