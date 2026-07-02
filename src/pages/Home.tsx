import { useNavigate } from 'react-router-dom'
import './Home.css'
import { useMemo } from 'react'
import Waterfall from '../components/Waterfall'
import type { WaterfallItem } from '../types/feed'
import { generateMock } from '../mock/waterfall'

export default function Home() {
  const navigate = useNavigate()
  const items = useMemo(() => generateMock(20), [])

  const handleCardClick = (item: WaterfallItem) => {
    navigate(`/feed/${item.id}`)
  }

  return (
    <div className="home">
      <Waterfall items={items} onCardClick={handleCardClick} />
    </div>
  )
}
