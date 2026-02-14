import './sections.css'

const projects = [
  {
    title: 'VETTA',
    desc: 'Smart AI-integrated veterinary app — streamlining clinic workflows with intelligent diagnostics and patient management.',
    tags: ['Python', 'AI', 'React Native'],
    status: 'wip',
    org: 'DETA',
  },
  {
    title: 'IMEJI',
    desc: 'Personalized easy-nano banana interface — a SaaS platform making complex tools simple and accessible.',
    tags: ['JavaScript', 'SaaS', 'UI/UX'],
    status: 'wip',
    org: 'DETA',
  },
  {
    title: 'REYDR',
    desc: 'Early warning system and algorithm for disease and outbreak prevention — real-time monitoring and predictive alerts.',
    tags: ['Python', 'Data Science', 'ML'],
    status: 'wip',
    org: 'DETA',
  },
  {
    title: 'Conecta Panama',
    desc: 'App connecting communities across Panama, making local services and civic participation accessible to everyone.',
    tags: ['JavaScript', 'Node.js', 'Mobile'],
    status: 'done',
  },
  {
    title: 'ITSE Website',
    desc: 'Redesign and modernization of the ITSE institutional website — improved UX, performance, and accessibility.',
    tags: ['React', 'CSS', 'Web'],
    status: 'done',
  },
  {
    title: 'InpointOS & InmindOS',
    desc: 'Research papers on smart context-aware operating systems — computer interfacing and robot manipulation through hand gestures and EEG brain signals.',
    tags: ['Research', 'C', 'OS Design', 'EEG'],
    status: 'paper',
  },
  {
    title: 'GitHub Projects',
    desc: 'Personal open-source work — CLI tools, creative coding experiments, API wrappers, and developer utilities.',
    tags: ['Open Source', 'Python', 'JS'],
    status: 'done',
  },
]

const statusMap = {
  done:  { label: 'Shipped',     cls: 'project-status--done' },
  wip:   { label: 'In Progress', cls: 'project-status--wip' },
  paper: { label: 'Research',    cls: 'project-status--paper' },
}

export default function ProjectsSection() {
  return (
    <div className="projects-grid">
      {projects.map((p, i) => {
        const s = statusMap[p.status]
        return (
          <div
            key={p.title}
            className="project-card"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="project-card-header">
              <h4 className="project-card-title">{p.title}</h4>
              <span className={`project-status ${s.cls}`}>{s.label}</span>
            </div>
            <p className="project-card-desc">{p.desc}</p>
            <div className="project-tags">
              {p.org && (
                <span className="project-tag" style={{
                  background: 'rgba(180, 100, 255, 0.2)',
                  borderColor: 'rgba(180, 100, 255, 0.35)',
                  color: '#e0c0ff',
                }}>
                  {p.org}
                </span>
              )}
              {p.tags.map((t) => (
                <span key={t} className="project-tag">{t}</span>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
