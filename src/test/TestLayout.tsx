import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import './TestLayout.css'

export default function TestLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const isRoot = location.pathname === '/test'

  return (
    <div className="test-layout">
      {!isRoot && (
        <div className="test-layout-bar">
          <button className="test-layout-back" onClick={() => navigate('/test')}>
            &lsaquo; 返回
          </button>
          <span className="test-layout-title">组件测试</span>
        </div>
      )}
      <div className="test-layout-body">
        <Outlet />
      </div>
    </div>
  )
}
