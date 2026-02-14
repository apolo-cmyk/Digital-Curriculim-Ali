import { useState } from 'react'
import './sections.css'

const achievements = [
  {
    icon: '\u2605',
    title: 'Breakthrough Junior Challenge 2024',
    desc: 'Top-30 global semifinalist and Popular Vote Regional Champion for Central/South America. First Panamanian in the official results. Topic: "Prions and Protein Folding." Featured by La Prensa, FeTV, and Telemetro.',
    badge: 'Regional Champion',
    badgeCls: 'achievement-badge--gold',
    images: [
      '/achievements/newspaperreportaboutscholarshipcompetition.png',
    ],
  },
  {
    icon: '\u2726',
    title: 'Hackathon ITSE-MUPA 2025 — 1st Place',
    desc: 'Won first place at the Hackathon ITSE-MUPA 2025 "Jovenes Innovadores Creando Soluciones para el Futuro," building a working prototype with a team under competition pressure.',
    badge: '1st Place',
    badgeCls: 'achievement-badge--gold',
    images: [
      '/achievements/hackathonpicturegroupwinners.png',
      '/achievements/primer puesto hackathon ITSE.png',
      '/achievements/proyect do hackathon.png',
    ],
  },
  {
    icon: '\u2736',
    title: '1st Place — Biology Olympiad',
    desc: 'Won first place in the internal Biology Olympiad at Colegio Bilingue San Jose del Carmen during Semana SECUBICAR 2024.',
    badge: '1st Place',
    badgeCls: 'achievement-badge--gold',
    images: [
      '/achievements/SAM_1791.png',
    ],
  },
  {
    icon: '\u2726',
    title: '1st Place — Physics Project SECUBICAR',
    desc: 'First place for a physics project on micro-scale asphalt melting for urban growth efficiency in Panama — research merging physics with community wellness.',
    badge: '1st Place',
    badgeCls: 'achievement-badge--gold',
    images: [
      '/achievements/highschoolphysicsprojectforcommunitywellness.png',
    ],
  },
  {
    icon: '\u2726',
    title: '1st Place — Chemistry in the Kitchen',
    desc: 'Won first place in the III Competencia de Quimica en La Cocina 2024 at Colegio Bilingue San Jose del Carmen.',
    badge: '1st Place',
    badgeCls: 'achievement-badge--gold',
    images: [
      '/achievements/SAM_1793.png',
    ],
  },
  {
    icon: '\u2710',
    title: 'Science Club — Vocero & Graphic Designer',
    desc: 'Member of the Club de Ciencias board (2023) as Vocero, and graphic designer for the Club Robotica Carmelita (2024) at Colegio Bilingue San Jose del Carmen.',
    badge: 'Leadership',
    badgeCls: 'achievement-badge--media',
    images: [
      '/achievements/SAM_1792.png',
      '/achievements/SAM_1796.png',
      '/achievements/SAM_1794.png',
    ],
  },
  {
    icon: '\u2261',
    title: 'English Language Assessment — Excellence',
    desc: 'Excellence Certification for achieving Intermediate level on the English Language Assessment.',
    badge: 'Certified',
    badgeCls: 'achievement-badge--media',
    images: [
      '/achievements/englishcertificate.png',
    ],
  },
  {
    icon: '\u2736',
    title: 'AYSE Language & Literature Recognition',
    desc: 'Recognized for outstanding performance in the AYSE assessment for Lengua y Literatura, 6th grade, 2017-2018.',
    badge: 'Awarded',
    badgeCls: 'achievement-badge--gold',
    images: [
      '/achievements/SAM_1795.png',
    ],
  },
  {
    icon: '\u2736',
    title: 'Beca Deveaux',
    desc: 'Currently applying for the Deveaux Scholarship — a merit-based opportunity recognizing academic and creative excellence.',
    badge: 'In Progress',
    badgeCls: 'achievement-badge--active',
    images: [],
  },
]

export default function AchievementsSection() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      <div className="achievements-grid">
        {achievements.map((a, i) => (
          <div
            key={a.title}
            className="achievement-card"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <span className="achievement-icon">{a.icon}</span>
            <h4 className="achievement-title">{a.title}</h4>
            <p className="achievement-desc">{a.desc}</p>
            <span className={`achievement-badge ${a.badgeCls}`}>{a.badge}</span>
            {a.images.length > 0 && (
              <div className="achievement-images">
                {a.images.map((src) => (
                  <img
                    key={src}
                    className="achievement-img"
                    src={src}
                    alt={a.title}
                    onClick={() => setLightbox(src)}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {lightbox && (
        <div className="achievement-lightbox" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Achievement" />
        </div>
      )}
    </>
  )
}
