import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Waterfall from '../components/Waterfall'
import type { WaterfallItem } from '../types/feed'
import { generateMock } from '../mock/waterfall'
import './WaterfallDemo.css'

const INITIAL_COUNT = 15

export default function WaterfallDemo() {
  const navigate = useNavigate()
  const [count, setCount] = useState(INITIAL_COUNT)

  const items = useMemo(() => generateMock(count), [count])

  const handleCardClick = (item: WaterfallItem) => {
    navigate(`/test/waterfall/${item.id}`)
  }

  return (
    <div className="demo-page">
      <div className="demo-panel">
        <div className="demo-control">
          <label>卡片数量</label>
          <input
            type="range"
            min={5}
            max={40}
            value={count}
            onChange={e => setCount(Number(e.target.value))}
          />
          <span>{count}</span>
        </div>
      </div>

      <Waterfall items={items} onCardClick={handleCardClick} />
    </div>
  )
}
