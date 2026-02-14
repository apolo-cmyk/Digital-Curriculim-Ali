import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ASCIIText from '../components/ASCIIText'
import Dither from '../components/Dither'

export default function IntroPage() {
  const navigate = useNavigate()
  const [fadeOut, setFadeOut] = useState(false)

  const handleTrigger = useCallback(() => {
    if (!fadeOut) setFadeOut(true)
  }, [fadeOut])

  useEffect(() => {
    const onKey = () => handleTrigger()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleTrigger])

  const handleTransitionEnd = () => {
    if (fadeOut) navigate('/home')
  }

  return (
    <div
      onClick={handleTrigger}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        cursor: 'pointer',
      }}
    >
      {/* Dither background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Dither
          waveColor={[0.12, 0.12, 0.12]}
          disableAnimation={false}
          enableMouseInteraction
          mouseRadius={0.15}
          colorNum={3}
          pixelSize={2}
          waveAmplitude={0.25}
          waveFrequency={4.5}
          waveSpeed={0.03}
        />
      </div>

      {/* ASCII text overlay */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
        <ASCIIText
          text="Press any button to start."
          textFontSize={30}
          asciiFontSize={3}
          planeBaseHeight={2}
        />
      </div>

      {/* White fade overlay */}
      <div
        onTransitionEnd={handleTransitionEnd}
        style={{
          position: 'fixed',
          inset: 0,
          background: '#fff',
          opacity: fadeOut ? 1 : 0,
          transition: 'opacity 1.5s ease-in',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />
    </div>
  )
}
