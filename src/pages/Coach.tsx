import { useNavigate } from 'react-router-dom'
import CoachCard from '../components/CoachCard'
import type { CoachData } from '../types/coach'
import { MOCK_COACHES } from '../mock/coaches'
import './Coach.css'

export default function Coach() {
  const navigate = useNavigate()

  const handleBook = (coach: CoachData) => {
    navigate(`/coach/book?coach=${coach.id}`)
  }

  return (
    <div className="coach-page">
      <div className="coach-list">
        {MOCK_COACHES.map(coach => (
          <CoachCard key={coach.id} coach={coach} onBook={handleBook} />
        ))}
      </div>
    </div>
  )
}
