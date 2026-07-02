import CoachCard from '../components/CoachCard'
import { MOCK_COACHES } from '../mock/coaches'
import './Coach.css'

export default function Coach() {
  return (
    <div className="coach-page">
      <div className="coach-list">
        {MOCK_COACHES.map(coach => (
          <CoachCard key={coach.id} coach={coach} />
        ))}
      </div>
    </div>
  )
}
