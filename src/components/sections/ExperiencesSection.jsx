import './sections.css'

const experiences = [
  {
    org: 'Breakthrough Junior Challenge 2024',
    role: 'Semifinalist & Popular Vote Regional Champion — Central/South America',
    desc: 'Competed in the global science-video competition (2,300+ applicants, 200+ countries) with a video on "Prions and Protein Folding." Selected as one of ~30 global semifinalists and named Regional Champion. First Panamanian to appear in the official results. Covered by La Prensa, FeTV, and Telemetro.',
    period: '2024',
    links: [
      { label: 'La Prensa Article', href: 'https://www.prensa.com/vivir/alejandro-polo-joven-panameno-de-18-anos-entre-los-30-finalistas-del-breakthrough-junior-challenge/' },
      { label: 'My Video', href: 'https://www.youtube.com/watch?v=mAtNGMuL8S0' },
      { label: 'Official Results', href: 'https://breakthroughjuniorchallenge.org/winners/2024' },
      { label: 'Finalists Announcement', href: 'https://breakthroughjuniorchallenge.org/news/47' },
      { label: 'Breakthrough Facebook', href: 'https://www.facebook.com/BreakthroughPrize/posts/alejandro-a-breakthrough-junior-challenge-semifinalist-from-panama-created-a-vid/1211249374363289/' },
    ],
  },
  {
    org: 'Deta',
    role: 'Intern Junior Developer',
    desc: 'Building cloud-based tools and developer platforms at detahub.com — shipping features across VETTA, IMEJI, and REYDR using Scrum/Jira workflows.',
    period: 'Ongoing',
  },
  {
    org: 'MUPA',
    role: 'Technology & Community',
    desc: 'Applied technology to community projects, bridging the gap between innovation and local impact.',
    period: 'Ongoing',
  },
  {
    org: 'ITSE Deta Club',
    role: 'Club Member & Contributor',
    desc: 'Collaborative tech club focused on hands-on learning, hackathons, and building projects that solve real problems.',
    period: 'Ongoing',
  },
]

export default function ExperiencesSection() {
  return (
    <div className="timeline">
      {experiences.map((exp, i) => (
        <div
          key={exp.org}
          className="timeline-item"
          style={{ animationDelay: `${0.2 + i * 0.18}s` }}
        >
          <div className="timeline-dot" style={{ animationDelay: `${i * 0.3}s` }} />
          <div className="timeline-card">
            <h4 className="timeline-card-org">{exp.org}</h4>
            <p className="timeline-card-role">{exp.role}</p>
            <p className="timeline-card-desc">{exp.desc}</p>
            {exp.links && (
              <div className="timeline-links">
                {exp.links.map((link) => (
                  <a
                    key={link.href}
                    className="timeline-link"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
            <span className="timeline-card-period">{exp.period}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
