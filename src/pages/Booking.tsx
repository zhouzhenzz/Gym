import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import CoachCard from '../components/CoachCard'
import Calendar from '../components/Calendar'
import Timeline from '../components/Timeline'
import { MOCK_COACHES } from '../mock/coaches'
import type { CoachData } from '../types/coach'
import './Booking.css'

/* 保证 MOCK_COACHES 非空，fallback 永远有值 */
const getCoach = (coachId: string | null): CoachData =>
  MOCK_COACHES.find(c => c.id === coachId) ?? MOCK_COACHES[0]!

export default function Booking() {
  const [searchParams] = useSearchParams()
  const coachId = searchParams.get('coach')

  const coach = useMemo(
    () => getCoach(coachId),
    [coachId]
  )

  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [step, setStep] = useState<'coach' | 'date' | 'time'>('coach')

  const handleBookCoach = (_coach: CoachData) => setStep('date')

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    setStep('time')
  }

  const handleConfirmSchedule = (tasks: { id: string; time: number; name: string }[]) => {
    alert(
      `预约确认！\n教练：${coach.name}\n日期：${selectedDate?.toLocaleDateString('zh-CN')}\n` +
        tasks.map(t => `  ${t.name} — ${formatTaskTime(t.time)}`).join('\n')
    )
    setStep('coach')
    setSelectedDate(null)
  }

  return (
    <div className="booking">
      {/* 步骤指示器 */}
      <div className="booking-step-indicator">
        <div className={`booking-step-dot${step === 'coach' ? ' active' : ''}`} />
        <div className="booking-step-line" />
        <div className={`booking-step-dot${step === 'date' ? ' active' : ''}`} />
        <div className="booking-step-line" />
        <div className={`booking-step-dot${step === 'time' ? ' active' : ''}`} />
      </div>

      {/* 教练卡片 & 日历 */}
      <div className="booking-top-row">
        <CoachCard coach={coach} onBook={handleBookCoach} />
        <Calendar selectedDate={selectedDate} onDateSelect={handleDateSelect} />
      </div>

      {/* 时间线 */}
      {(step === 'date' || step === 'time') && (
        <div className="booking-timeline-wrap">
          <Timeline onConfirm={handleConfirmSchedule} />
        </div>
      )}

      {/* 手机端悬浮按钮 */}
      {step === 'coach' && (
        <button className="booking-fab" onClick={() => handleBookCoach(coach)}>
          预约咨询
        </button>
      )}
    </div>
  )
}

function formatTaskTime(t: number): string {
  const h = Math.floor(t)
  const m = t % 1 === 0 ? '00' : '30'
  return `${h}:${m}`
}
