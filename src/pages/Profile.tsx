import './Coach.css'

export default function Profile() {
  return (
    <div className="profile-page">
      <div className="placeholder">
        <svg viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="12" fill="rgba(0,0,0,0.04)" />
          <circle cx="24" cy="18" r="6" stroke="rgba(0,0,0,0.15)" strokeWidth="1.6" />
          <path d="M12 34c0-5 5.4-9 12-9s12 4 12 9" stroke="rgba(0,0,0,0.15)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <p className="placeholder-text">个人中心（开发中）</p>
      </div>
    </div>
  )
}
