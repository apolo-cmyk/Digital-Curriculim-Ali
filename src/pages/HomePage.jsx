import { useState } from 'react'
import Dither from '../components/Dither'
import CardSwap, { Card } from '../components/CardSwap'
import SectionOverlay from '../components/SectionOverlay'

const sections = [
  { label: 'About Me', key: 'about' },
  { label: 'Skills', key: 'skills' },
  { label: 'Projects', key: 'projects' },
  { label: 'Experiences', key: 'experiences' },
  { label: 'Achievements', key: 'achievements' },
  { label: 'Contact', key: 'contact' },
]

export default function HomePage() {
  const [activeSection, setActiveSection] = useState(null)

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#000', overflow: 'hidden' }}>
      {/* Dark purple dither background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Dither
          waveColor={[0.25, 0.05, 0.35]}
          disableAnimation={false}
          enableMouseInteraction
          mouseRadius={0.2}
          colorNum={4}
          pixelSize={2}
          waveAmplitude={0.35}
          waveFrequency={6}
          waveSpeed={0.04}
        />
      </div>

      {/* Content overlay */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CardSwap
          width={420}
          height={260}
          cardDistance={50}
          verticalDistance={60}
          delay={5000}
          pauseOnHover={false}
          paused={!!activeSection}
          enableScrollSwap
          skewAmount={4}
          easing="elastic"
          onCardClick={(i) => setActiveSection(sections[i])}
        >
          {sections.map((s) => (
            <Card
              key={s.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(20, 0, 30, 0.85)',
                border: '1px solid rgba(180, 100, 255, 0.4)',
                cursor: 'pointer',
                userSelect: 'none',
              }}
            >
              <span
                style={{
                  color: '#e0c0ff',
                  fontSize: '1.8rem',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                }}
              >
                {s.label}
              </span>
            </Card>
          ))}
        </CardSwap>
      </div>

      {/* Section overlay */}
      <SectionOverlay
        section={activeSection}
        onClose={() => setActiveSection(null)}
      />
    </div>
  )
}
