'use client'

import { memo, useEffect, useMemo, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { ISourceOptions } from '@tsparticles/engine'

const ParticleBackground = memo(function ParticleBackground() {
  const [engineReady, setEngineReady] = useState(false)
  const [particleCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 30 : 60
  )

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => {
      setEngineReady(true)
    })
  }, [])

  const options: ISourceOptions = useMemo(() => ({
    background: { color: { value: 'transparent' } },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'repulse' },
      },
      modes: { repulse: { distance: 80, duration: 0.4 } },
    },
    particles: {
      color: { value: '#ffffff' },
      links: {
        color: '#6C63FF',
        distance: 150,
        enable: true,
        opacity: 0.15,
        width: 1,
      },
      move: { enable: true, speed: 0.8, random: true, outModes: { default: 'bounce' } },
      number: { value: particleCount, density: { enable: true } },
      opacity: { value: { min: 0.1, max: 0.3 } },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 2 } },
    },
    detectRetina: true,
  }), [particleCount])

  if (!engineReady) return null

  return (
    <Particles
      id="hero-particles"
      options={options}
      className="absolute inset-0 z-0"
    />
  )
})

export default ParticleBackground
