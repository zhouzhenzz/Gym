import './Waterfall.css'
import type { WaterfallItem } from '../types/feed'

export default function Waterfall({
  items,
  columns = 3,
  gap = 14,
  onCardClick,
}: {
  items: WaterfallItem[]
  columns?: number
  gap?: number
  onCardClick?: (item: WaterfallItem) => void
}) {
  return (
    <div
      className="wf-container"
      style={{
        columnCount: columns,
        columnGap: `${gap}px`,
      }}
    >
      {items.map(item => (
        <div
          key={item.id}
          className="wf-card"
          onClick={() => onCardClick?.(item)}
        >
          <div
            className="wf-image"
            style={{
              height: item.imageHeight,
              background: `linear-gradient(135deg, ${item.avatar}, ${item.avatar}88)`,
            }}
          >
            <span className="wf-image-label">
              {item.tags.map(t => `#${t}`).join(' ')}
            </span>
          </div>

          <div className="wf-title">{item.title}</div>

          <div className="wf-footer">
            <div className="wf-author">
              <span
                className="wf-author-avatar"
                style={{ background: item.avatar }}
              />
              <span className="wf-author-name">{item.author}</span>
            </div>
            <div className="wf-likes">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {item.likes >= 1000 ? `${(item.likes / 1000).toFixed(1)}k` : item.likes}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
