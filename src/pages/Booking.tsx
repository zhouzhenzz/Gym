import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import CoachCard from '../components/CoachCard'
import Calendar from '../components/Calendar'
import Timeline from '../components/Timeline'
import { MOCK_COACHES } from '../mock/coaches'
import type { CoachData } from '../types/coach'
import './Booking.css'

const getCoach = (coachId: string | null): CoachData =>
  MOCK_COACHES.find(c => c.id === coachId) ?? MOCK_COACHES[0]!

export default function Booking() {
  const [searchParams] = useSearchParams()
  const coachId = searchParams.get('coach')

  const coach = useMemo(() => getCoach(coachId), [coachId])

  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const handleDateSelect = (date: Date) => setSelectedDate(date)

  const handleConfirmSchedule = (tasks: { id: string; time: number; name: string }[]) => {
    alert(
      `预约确认！\n教练：${coach.name}\n日期：${selectedDate?.toLocaleDateString('zh-CN')}\n` +
        tasks.map(t => `  ${t.name} — ${formatTaskTime(t.time)}`).join('\n')
    )
    setSelectedDate(null)
  }

  return (
    <div className="booking">
      <div className="booking-top-row">
        <CoachCard coach={coach} />
        <Calendar selectedDate={selectedDate} onDateSelect={handleDateSelect} />
      </div>

      {selectedDate && (
        <div className="booking-timeline-wrap">
          <Timeline onConfirm={handleConfirmSchedule} />
        </div>
      )}
    </div>
  )
}

function formatTaskTime(t: number): string {
  const h = Math.floor(t)
  const m = t % 1 === 0 ? '00' : '30'
  return `${h}:${m}`
}
