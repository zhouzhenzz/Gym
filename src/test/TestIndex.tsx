import { useNavigate } from 'react-router-dom'
import './TestIndex.css'

const demos = [
  {
    path: '/test/waterfall',
    name: 'Waterfall 瀑布流',
    desc: '类似小红书的卡片瀑布流布局，CSS columns 实现',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <rect x="3" y="3" width="7" height="10" rx="2" />
        <rect x="13" y="3" width="8" height="6" rx="2" />
        <rect x="3" y="16" width="6" height="8" rx="2" />
        <rect x="12" y="12" width="9" height="12" rx="2" />
      </svg>
    ),
  },
]

export default function TestIndex() {
  const navigate = useNavigate()

  return (
    <div className="test-index">
      <h2>组件测试中心</h2>
      <p className="test-index-sub">点击进入各组件调试面板</p>

      <div className="test-index-grid">
        {demos.map(demo => (
          <div
            key={demo.path}
            className="test-index-card"
            onClick={() => navigate(demo.path)}
          >
            <div className="test-index-card-icon">{demo.icon}</div>
            <div className="test-index-card-name">{demo.name}</div>
            <div className="test-index-card-desc">{demo.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
