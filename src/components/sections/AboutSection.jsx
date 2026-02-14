import { useState, useEffect } from 'react'
import './sections.css'

const lines = [
  { key: 'name',     label: 'NAME',      value: 'Alejandro "Ali" Polo Palacios' },
  { key: 'age',      label: 'AGE',       value: '19' },
  { key: 'location', label: 'FROM',      value: 'Panama Oeste, Panama' },
  { key: 'langs',    label: 'LANGUAGES', value: 'Spanish & English (native)' },
  { key: 'current',  label: 'STUDYING',  value: 'AI @ ITSE' },
  { key: 'work',     label: 'WORKING',   value: 'Jr. Developer @ detahub.com' },
  { key: 'vibes',    label: 'VIBES',     value: 'Sci-fi nerd, vampire movies, music' },
]

const education = [
  { level: 'Primary',     school: 'La Salle',                    note: null },
  { level: 'Junior High', school: 'Colegio Rioclaro',            note: null },
  { level: 'High School', school: 'Col. Bilingue San Jose del Carmen', note: 'Prom King \u00B7 Top of Class' },
  { level: 'Current',     school: 'ITSE',                        note: 'Technical Degree in AI' },
]

export default function AboutSection() {
  const [revealed, setRevealed] = useState(0)

  useEffect(() => {
    if (revealed >= lines.length) return
    const t = setTimeout(() => setRevealed((r) => r + 1), 300)
    return () => clearTimeout(t)
  }, [revealed])

  return (
    <div className="about-wrapper">
      {/* Profile header */}
      <div className="about-profile">
        <div className="about-avatar">
          <div className="about-avatar-ring" />
          <div className="about-avatar-inner">
            <img src="/portrait.png" alt="Ali" />
          </div>
        </div>
        <div className="about-intro">
          <h3>Alejandro &ldquo;Ali&rdquo; Polo</h3>
          <p>Developer &bull; AI Student &bull; Technologist</p>
        </div>
      </div>

      {/* Terminal-style info reveal */}
      <div className="about-terminal">
        <div className="about-terminal-header">
          <span className="about-terminal-dot" style={{ background: '#ff5f57' }} />
          <span className="about-terminal-dot" style={{ background: '#ffbd2e' }} />
          <span className="about-terminal-dot" style={{ background: '#28c840' }} />
          <span className="about-terminal-title">whoami.sh</span>
        </div>
        <div className="about-terminal-body">
          {lines.slice(0, revealed).map((line, i) => (
            <div
              key={line.key}
              className="about-line"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span className="about-prompt">&#9654;</span>
              <span className="about-label">{line.label}</span>
              <span className="about-value">{line.value}</span>
            </div>
          ))}
          {revealed < lines.length && <span className="about-cursor">&#9612;</span>}
        </div>
      </div>

      {/* Education path */}
      <div className="about-education">
        <h4>Education</h4>
        <div className="about-edu-steps">
          {education.map((e, i) => (
            <div
              key={e.level}
              className="about-edu-step"
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              <span className="about-edu-step-label">{e.level}</span>
              <span className="about-edu-step-name">{e.school}</span>
              {e.note && <span className="about-edu-step-note">{e.note}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* What drives me */}
      <div className="about-drives">
        <h4>What Drives Me</h4>
        <p>
          I&rsquo;ve always been an avid fan of heavy sci-fi novels and movies. They show,
          through the lens of fiction, the potential of humanity to overcome its limitations
          and achieve anything we set our minds to. I want to be part of the people who
          bring that potential to reality.
        </p>
        <p>
          I believe all technology is interconnected, and with AI the gaps that used to
          separate different fields are closing. In the future, people in my industry
          won&rsquo;t be just developers, or data scientists, or AI engineers &mdash;
          but simply <strong style={{ color: '#e0c0ff' }}>Technologists</strong>.
          That&rsquo;s who I want to be.
        </p>
      </div>
    </div>
  )
}
