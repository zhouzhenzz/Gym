import { useState } from 'react'
import type { CoachData } from '../types/coach'
import './CoachCard.css'

interface CoachCardProps {
  coach: CoachData
  onBook?: (coach: CoachData) => void
}

export default function CoachCard({ coach, onBook }: CoachCardProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  return (
    <div className="coach-card">
      {/* ---- TOP ---- */}
      <div className="coach-top">
        <div className="coach-avatar">
          <svg viewBox="0 0 78 78" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="78" height="78" rx="39" fill="rgba(255,255,255,0.1)" />
            <circle cx="39" cy="30" r="10" fill="rgba(255,255,255,0.4)" />
            <path d="M22 58c0-8 7.6-14 17-14s17 6 17 14" fill="rgba(255,255,255,0.4)" />
          </svg>
        </div>
        <div>
          <div className="coach-title">{coach.name}</div>
          <div className="coach-sub">{coach.title}</div>
          <div className="coach-badge">{coach.experience}</div>
        </div>
      </div>

      {/* ---- STATS ---- */}
      <div className="coach-stats">
        <div className="coach-stat">
          <svg className="coach-icon" viewBox="0 0 24 24">
            <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4z" />
            <path d="M4 20c0-3.5 3.5-6 8-6s8 2.5 8 6" />
          </svg>
          <div className="coach-stat-label">性别</div>
          <div className="coach-stat-value">{coach.gender}</div>
        </div>
        <div className="coach-stat">
          <svg className="coach-icon" viewBox="0 0 24 24">
            <path d="M12 7v10" />
            <path d="M8 11h8" />
          </svg>
          <div className="coach-stat-label">年龄</div>
          <div className="coach-stat-value">{coach.age}</div>
        </div>
        <div className="coach-stat">
          <svg className="coach-icon" viewBox="0 0 24 24">
            <path d="M7 3v18" />
            <path d="M17 3v18" />
          </svg>
          <div className="coach-stat-label">身高</div>
          <div className="coach-stat-value">{coach.height}</div>
        </div>
        <div className="coach-stat">
          <svg className="coach-icon" viewBox="0 0 24 24">
            <path d="M5 20h14" />
            <path d="M7 16h10" />
          </svg>
          <div className="coach-stat-label">体重</div>
          <div className="coach-stat-value">{coach.weight}</div>
        </div>
        <div className="coach-stat">
          <svg className="coach-icon" viewBox="0 0 24 24">
            <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
          </svg>
          <div className="coach-stat-label">区域</div>
          <div className="coach-stat-value">{coach.location}</div>
        </div>
      </div>

      {/* ---- MODULES ---- */}
      <div className="coach-modules">
        <div className="coach-box">
          <div className="coach-box-title">SPECIALTIES</div>
          <div className="coach-tag-list">
            {coach.specialties.map(tag => (
              <div
                key={tag}
                className={`coach-tag ${selectedTags.includes(tag) ? 'selected' : ''}`}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div className="coach-box">
          <div className="coach-box-title">TRAINING STYLE</div>
          <div className="coach-desc">{coach.style}</div>
        </div>
      </div>

      {/* ---- BOTTOM ---- */}
      <div className="coach-bottom">
        <div className="coach-phone">
          <svg className="coach-icon" viewBox="0 0 24 24">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1.8.3 1.6.6 2.4a2 2 0 0 1-.5 2.1L9 10a16 16 0 0 0 5 5l.8-1.1a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.4.6A2 2 0 0 1 22 16.9z" />
          </svg>
          {coach.phone}
        </div>
        <button className="coach-cta" onClick={() => onBook?.(coach)}>
          预约咨询 &rarr;
        </button>
      </div>
    </div>
  )
}
