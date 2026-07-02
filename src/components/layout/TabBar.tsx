import { useNavigate, useLocation } from 'react-router-dom'
import './TabBar.css'

interface Tab {
  key: string
  label: string
  path: string
  icon: JSX.Element
}

const TABS: Tab[] = [
  {
    key: 'home',
    label: '首页',
    path: '/home',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    key: 'coach',
    label: '私教',
    path: '/coach',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        <path d="M8 3.13a4 4 0 0 0 0 7.75" />
      </svg>
    ),
  },
  {
    key: 'messages',
    label: '消息',
    path: '/messages',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    key: 'profile',
    label: '我的',
    path: '/profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
]

export default function TabBar() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/home') return location.pathname === '/home' || location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <nav className="tabbar">
      {TABS.map(tab => (
        <button
          key={tab.key}
          className={`tabbar-item${isActive(tab.path) ? ' tabbar-item--active' : ''}`}
          onClick={() => navigate(tab.path)}
        >
          <span className="tabbar-icon">{tab.icon}</span>
          <span className="tabbar-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
