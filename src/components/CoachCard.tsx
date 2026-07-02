import { useState } from 'react'
import type { CoachData } from '../types/coach'
import './CoachCard.css'

interface CoachCardProps {
  coach: CoachData
}

export default function CoachCard({ coach }: CoachCardProps) {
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
          {coach.avatarUrl ? (
            <img src={coach.avatarUrl} alt={coach.name} />
          ) : (
            <svg viewBox="0 0 78 78" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="78" height="78" rx="39" fill="rgba(0,0,0,0.08)" />
              <circle cx="39" cy="30" r="10" fill="#1a1a1a" />
              <path d="M22 58c0-8 7.6-14 17-14s17 6 17 14" fill="#1a1a1a" />
            </svg>
          )}
        </div>
        <div>
          <div className="coach-title">{coach.name}</div>
          <div className="coach-sub">{coach.title}</div>
          <div className="coach-badge">{coach.experience}</div>
        </div>
      </div>

      {/* ---- STATS ---- */}
      <div className="coach-stats">
        {[['性别', coach.gender], ['年龄', coach.age], ['身高', coach.height], ['体重', coach.weight], ['区域', coach.location]].map(([label, value]) => (
          <div className="coach-stat" key={label}>
            <div className="coach-stat-label">{label}</div>
            <div className="coach-stat-value">{value}</div>
          </div>
        ))}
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
        <button className="coach-cta" onClick={() => alert('获得联系')}>
          预约咨询 &rarr;
        </button>
      </div>
    </div>
  )
}
