import { Outlet } from 'react-router-dom'
import TopBar from './TopBar'
import TabBar from './TabBar'
import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <TopBar />
      <main className="layout-content">
        <Outlet />
      </main>
      <TabBar />
    </div>
  )
}
