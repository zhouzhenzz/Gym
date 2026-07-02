import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Coach from './pages/Coach'
import Messages from './pages/Messages'
import Profile from './pages/Profile'
import Booking from './pages/Booking'
import FeedDetail from './pages/FeedDetail'
import TestLayout from './test/TestLayout'
import TestIndex from './test/TestIndex'
import WaterfallDemo from './test/WaterfallDemo'
import WaterfallDetail from './test/WaterfallDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 主 Layout（含顶栏底栏） */}
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="coach" element={<Coach />} />
          <Route path="messages" element={<Messages />} />
          <Route path="profile" element={<Profile />} />
          <Route path="coach/book" element={<Booking />} />
          <Route path="feed/:id" element={<FeedDetail />} />
        </Route>

        {/* 测试模块（独立布局，无顶栏底栏） */}
        <Route path="test" element={<TestLayout />}>
          <Route index element={<TestIndex />} />
          <Route path="waterfall" element={<WaterfallDemo />} />
          <Route path="waterfall/:id" element={<WaterfallDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
