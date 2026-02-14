import { useState, useEffect } from 'react'
import './sections.css'

const languages = [
  { name: 'Python',      pct: 92 },
  { name: 'JavaScript',  pct: 88 },
  { name: 'TypeScript',  pct: 78 },
  { name: 'C++',         pct: 65 },
  { name: 'C#',          pct: 60 },
  { name: 'HTML / CSS',  pct: 90 },
  { name: 'SQL',         pct: 75 },
  { name: 'Bash',        pct: 72 },
  { name: 'Swift',       pct: 50 },
]

const tagGroups = [
  {
    title: 'Frameworks & Libraries',
    icon: '\u25CB',
    tags: ['React', 'React Native', 'Next.js', 'Express.js', 'Flask', 'Django', 'FastAPI'],
  },
  {
    title: 'AI / Machine Learning',
    icon: '\u2261',
    tags: ['TensorFlow', 'PyTorch', 'Keras', 'Prompt Engineering', 'Data Preprocessing'],
  },
  {
    title: 'Creative Suite',
    icon: '\u2710',
    badge: '6 years',
    tags: ['Photoshop', 'Illustrator', 'After Effects', 'Kdenlive', 'GIMP', 'Blender'],
  },
  {
    title: 'Security',
    icon: '\u2691',
    badge: '2 years',
    tags: ['Kali Linux', 'Nmap', 'Metasploit', 'Wireshark', 'Burp Suite'],
  },
  {
    title: 'Tools & Workflow',
    icon: '\u2692',
    tags: ['Git', 'GitHub', 'Jira', 'Scrum', 'VS Code', 'Hardware Maintenance'],
    extra: ['Rust'],
  },
]

const softSkills = [
  {
    title: 'Fast Learner',
    desc: 'Picks up new skills and technologies extremely quickly. Just ask my boss at detahub.com.',
  },
  {
    title: 'Team Player',
    desc: 'Communicates ideas clearly and works well with teams, but thrives when given solo focus time.',
  },
  {
    title: 'Problem Solver',
    desc: '99 ideas per minute. Most won\'t make the cut, but the ones that do are always winners.',
  },
]

const levelLabel = (pct) => {
  if (pct >= 88) return 'pro'
  if (pct >= 70) return 'adv'
  if (pct >= 55) return 'mid'
  return 'new'
}

export default function SkillsSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(t)
  }, [])

  return (
    <div className="skills-section">
      {/* Languages — progress bars */}
      <div className="skills-category" style={{ animationDelay: '0s' }}>
        <div className="skills-category-header">
          <span className="skills-category-icon" style={{ color: '#b464ff' }}>{'\u25C6'}</span>
          <h4 className="skills-category-title">Languages</h4>
        </div>
        {languages.map((skill, si) => (
          <div key={skill.name} className="skill-row">
            <span className="skill-name">{skill.name}</span>
            <div className="skill-bar-track">
              <div
                className="skill-bar-fill"
                style={{
                  width: mounted ? `${skill.pct}%` : '0%',
                  background: 'linear-gradient(90deg, #b464ff, #b464ff88)',
                  animationDelay: `${si * 0.08}s`,
                }}
              />
            </div>
            <span className="skill-level">{levelLabel(skill.pct)}</span>
          </div>
        ))}
      </div>

      {/* Tag-based groups */}
      {tagGroups.map((group, gi) => (
        <div
          key={group.title}
          className="skills-tag-group"
          style={{ animationDelay: `${0.2 + gi * 0.1}s` }}
        >
          <div className="skills-tag-group-header">
            <span className="skills-tag-group-icon" style={{ color: '#b464ff' }}>
              {group.icon}
            </span>
            <h4 className="skills-tag-group-title">{group.title}</h4>
            {group.badge && (
              <span className="skills-tag-group-badge">{group.badge}</span>
            )}
          </div>
          <div className="skills-tags">
            {group.tags.map((tag, ti) => (
              <span
                key={tag}
                className="skills-tag"
                style={{ animationDelay: `${0.3 + gi * 0.1 + ti * 0.04}s` }}
              >
                {tag}
              </span>
            ))}
            {group.extra?.map((tag, ti) => (
              <span
                key={tag}
                className="skills-tag skills-tag--learning"
                style={{ animationDelay: `${0.3 + gi * 0.1 + (group.tags.length + ti) * 0.04}s` }}
                title="Currently learning"
              >
                {tag} *
              </span>
            ))}
          </div>
        </div>
      ))}

      {/* Soft skills */}
      <div className="soft-skills-section" style={{ animationDelay: '0.6s' }}>
        <div className="soft-skills-header">
          <span className="skills-category-icon" style={{ color: '#b464ff' }}>{'\u2764'}</span>
          <h4 className="soft-skills-title">Soft Skills</h4>
        </div>
        <div className="soft-skills-grid">
          {softSkills.map((s, i) => (
            <div
              key={s.title}
              className="soft-skill-card"
              style={{ animationDelay: `${0.65 + i * 0.1}s` }}
            >
              <p className="soft-skill-card-title">{s.title}</p>
              <p className="soft-skill-card-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
