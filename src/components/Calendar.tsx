import { useState, useMemo } from 'react'
import './Calendar.css'

interface CalendarProps {
  selectedDate?: Date | null
  onDateSelect?: (date: Date) => void
}

const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日']

export default function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const monthLabel = `${viewYear}年${viewMonth + 1}月`

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay()
  const startOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1

  const days = useMemo(() => {
    const result: (number | null)[] = []
    for (let i = 0; i < startOffset; i++) result.push(null)
    for (let d = 1; d <= daysInMonth; d++) result.push(d)
    return result
  }, [startOffset, daysInMonth])

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear(viewYear - 1)
      setViewMonth(11)
    } else {
      setViewMonth(viewMonth - 1)
    }
  }

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear(viewYear + 1)
      setViewMonth(0)
    } else {
      setViewMonth(viewMonth + 1)
    }
  }

  const isToday = (day: number) =>
    day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear()

  const isSelected = (day: number) =>
    selectedDate
      ? day === selectedDate.getDate() &&
        viewMonth === selectedDate.getMonth() &&
        viewYear === selectedDate.getFullYear()
      : false

  return (
    <div className="calendar-card">
      <div className="calendar-header">
        <div className="calendar-month">{monthLabel}</div>
        <div className="calendar-nav">
          <button className="calendar-btn" onClick={prevMonth}>&#8249;</button>
          <button className="calendar-btn" onClick={nextMonth}>&#8250;</button>
        </div>
      </div>

      <div className="calendar-week">
        {WEEKDAYS.map(w => (
          <div key={w}>{w}</div>
        ))}
      </div>

      <div className="calendar-days">
        {days.map((day, i) => (
          <div
            key={i}
            className={`calendar-day${day && isToday(day) ? ' today' : ''}${day && isSelected(day) ? ' active' : ''}${!day ? ' empty' : ''}`}
            onClick={() => {
              if (day) {
                onDateSelect?.(new Date(viewYear, viewMonth, day))
              }
            }}
          >
            {day ?? ''}
          </div>
        ))}
      </div>
    </div>
  )
}
