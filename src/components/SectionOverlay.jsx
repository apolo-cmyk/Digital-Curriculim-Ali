import { useState, useEffect, useCallback } from 'react'

const sectionContent = {
  about: {
    title: 'About Me',
    body: (
      <>
        <p>Name, age, and where I'm from.</p>
        <p>Previous studies and current studies.</p>
        <p>A brief introduction to who I am and what drives me.</p>
      </>
    ),
  },
  skills: {
    title: 'Skills',
    body: (
      <>
        <p>Technical skills, tools, and technologies I work with.</p>
        <p>Programming languages, frameworks, and development workflows.</p>
      </>
    ),
  },
  projects: {
    title: 'Projects',
    body: (
      <ul style={{ paddingLeft: '1.2rem', lineHeight: '2' }}>
        <li>Vetapp</li>
        <li>Conecta Panama</li>
        <li>GitHub Projects</li>
        <li>Wrappers</li>
        <li>Paper on InpointOS</li>
      </ul>
    ),
  },
  experiences: {
    title: 'Experiences',
    body: (
      <ul style={{ paddingLeft: '1.2rem', lineHeight: '2' }}>
        <li>Deta</li>
        <li>MUPA</li>
        <li>ITSE Deta Club</li>
      </ul>
    ),
  },
  achievements: {
    title: 'Achievements',
    body: (
      <ul style={{ paddingLeft: '1.2rem', lineHeight: '2' }}>
        <li>Hackathon</li>
        <li>Breakthrough Junior Challenge — press coverage</li>
        <li>Beca Deveaux — currently applying</li>
      </ul>
    ),
  },
  contact: {
    title: 'Contact',
    body: (
      <>
        <p>Phone number, email addresses, and GitHub profile.</p>
        <p>Currently working on: Techprendedores competition — Sickleave model, Vetta, IMEJI.</p>
      </>
    ),
  },
}

const styles = {
  backdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    zIndex: 20,
    transition: 'opacity 0.35s ease',
  },
  card: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%) scale(1)',
    width: '80vw',
    height: '80vh',
    zIndex: 30,
    background: 'rgba(20, 0, 30, 0.95)',
    border: '1px solid rgba(180, 100, 255, 0.4)',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    transition: 'opacity 0.35s ease, transform 0.35s ease',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.5rem 2rem',
    borderBottom: '1px solid rgba(180, 100, 255, 0.2)',
    flexShrink: 0,
  },
  title: {
    color: '#e0c0ff',
    fontSize: '1.6rem',
    fontFamily: "'IBM Plex Mono', monospace",
    fontWeight: 600,
    margin: 0,
  },
  closeBtn: {
    background: 'none',
    border: '1px solid rgba(180, 100, 255, 0.4)',
    color: '#e0c0ff',
    fontSize: '1rem',
    fontFamily: "'IBM Plex Mono', monospace",
    padding: '0.4rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  body: {
    flex: 1,
    overflowY: 'auto',
    padding: '2rem',
    color: '#c8a0e8',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '1.05rem',
    lineHeight: '1.8',
  },
}

export default function SectionOverlay({ section, onClose }) {
  const [rendered, setRendered] = useState(false)
  const [visible, setVisible] = useState(false)

  const close = useCallback(() => {
    setVisible(false)
  }, [])

  // Mount/unmount animation
  useEffect(() => {
    if (section) {
      setRendered(true)
      // Allow a frame for the DOM to paint before triggering the transition
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true))
      })
    } else {
      setVisible(false)
    }
  }, [section])

  const handleTransitionEnd = () => {
    if (!visible) {
      setRendered(false)
      onClose()
    }
  }

  // Escape key
  useEffect(() => {
    if (!rendered) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [rendered, close])

  if (!rendered) return null

  const content = section ? sectionContent[section.key] : null

  return (
    <>
      {/* Backdrop */}
      <div
        style={{ ...styles.backdrop, opacity: visible ? 1 : 0 }}
        onClick={close}
        onTransitionEnd={handleTransitionEnd}
      />

      {/* Content card */}
      <div
        style={{
          ...styles.card,
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translate(-50%, -50%) scale(1)'
            : 'translate(-50%, -50%) scale(0.92)',
        }}
      >
        <div style={styles.header}>
          <h2 style={styles.title}>{content?.title ?? section?.label}</h2>
          <button style={styles.closeBtn} onClick={close}>
            Close
          </button>
        </div>
        <div style={styles.body}>
          {content?.body ?? <p>Content coming soon.</p>}
        </div>
      </div>
    </>
  )
}
