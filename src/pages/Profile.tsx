import { useState } from 'react'
import Calendar from '../components/Calendar'
import Timeline from '../components/Timeline'
import './Profile.css'

export default function Profile() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [view, setView] = useState<'calendar' | 'timeline'>('calendar')

  return (
    <div className="profile-page">
      <div className={`transition-container ${view}`}>
        {view === 'calendar' && (
          <Calendar
            selectedDate={selectedDate}
            onDateSelect={(date) => {
              setSelectedDate(date)
              setView('timeline')
            }}
          />
        )}
        {view === 'timeline' && selectedDate && (
          <Timeline
            onConfirm={tasks => {
              alert(
                `日程确认！\n日期：${selectedDate.toLocaleDateString('zh-CN')}\n` +
                  tasks.map(t => `  ${t.name} — ${formatTime(t.time)}`).join('\n')
              )
            }}
            onBack={() => setView('calendar')}
          />
        )}
      </div>
    </div>
  )
}

function formatTime(t: number): string {
  const h = Math.floor(t)
  const m = t % 1 === 0 ? '00' : '30'
  return `${h}:${m}`
}
