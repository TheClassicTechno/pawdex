import { useEffect, useRef, useState } from 'react'
import catImage from './assets/Nyan-Cat-PNG-Transparent.webp'
import './App.css'

const STORAGE_KEY = 'nyan-pwa-clicks'
const GRAVITY = 0.16
const MAX_LIFE = 90
const SEGMENT_LIFE_MS = 500
const CAT_CENTER = { x: 0.5, y: 0.46 }

const rand = (min, max) => Math.random() * (max - min) + min

const createBeams = (width, height) => {
  const count = 18
  const startX = width * CAT_CENTER.x
  const startY = height * CAT_CENTER.y
  return Array.from({ length: count }, () => {
    const angle = rand(-1.9, -1.0)
    const speed = rand(3.2, 5.8)
    const hueStart = rand(0, 360)
    return {
      x: startX,
      y: startY,
      px: startX,
      py: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: MAX_LIFE + Math.round(rand(4, 20)),
      hueStart,
      hueSpeed: rand(240, 440),
      width: rand(2.5, 5.5),
    }
  })
}

function App() {
  const [count, setCount] = useState(0)
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const beamsRef = useRef([])
  const segmentsRef = useRef([])
  const sizeRef = useRef({ width: 1, height: 1 })

  useEffect(() => {
    const stored = Number(localStorage.getItem(STORAGE_KEY))
    if (!Number.isNaN(stored)) {
      setCount(stored)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(count))
  }, [count])

  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current
      const container = containerRef.current
      if (!canvas || !container) return
      const rect = container.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.floor(rect.width * dpr)
      canvas.height = Math.floor(rect.height * dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sizeRef.current = { width: rect.width, height: rect.height }
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const step = () => {
      const { width, height } = sizeRef.current
      if (!width || !height) {
        rafRef.current = requestAnimationFrame(step)
        return
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.14)'
      ctx.fillRect(0, 0, width, height)

      const now = performance.now()
      segmentsRef.current = segmentsRef.current.filter((segment) => {
        const age = now - segment.created
        return age < SEGMENT_LIFE_MS
      })

      ctx.globalCompositeOperation = 'source-over'
      ctx.lineCap = 'round'
      ctx.shadowBlur = 10
      ctx.shadowColor = 'rgba(0,0,0,0.0)'

      segmentsRef.current.forEach((segment) => {
        const age = now - segment.created
        const alpha = Math.max(0, 1 - age / SEGMENT_LIFE_MS)
        ctx.strokeStyle = segment.color
        ctx.globalAlpha = alpha
        ctx.lineWidth = segment.width
        ctx.beginPath()
        ctx.moveTo(segment.x0, segment.y0)
        ctx.lineTo(segment.x1, segment.y1)
        ctx.stroke()
      })

      ctx.globalAlpha = 1
      ctx.shadowBlur = 0


      beamsRef.current = beamsRef.current.filter((beam) => {
        beam.px = beam.x
        beam.py = beam.y
        beam.vy += GRAVITY
        beam.x += beam.vx
        beam.y += beam.vy
        beam.life += 1

        const currentHue = (beam.hueStart + (beam.life * beam.hueSpeed) / 60) % 360
        const color = `hsl(${currentHue}, 100%, 60%)`

        segmentsRef.current.push({
          x0: beam.px,
          y0: beam.py,
          x1: beam.x,
          y1: beam.y,
          width: beam.width,
          color,
          created: now,
        })

        return beam.life < beam.maxLife
      })

      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const spawnBeams = () => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const newBeams = createBeams(rect.width, rect.height)
    beamsRef.current.push(...newBeams)
  }

  const onCatTap = () => {
    setCount((prev) => prev + 1)
    spawnBeams()
  }

  return (
    <main className="game-shell">
      <div className="score" aria-live="polite">
        SCORE: {count}
      </div>
      <div className="game-area" ref={containerRef}>
        <canvas ref={canvasRef} className="trail-canvas" />

        <button type="button" className="nyan-cat" onClick={onCatTap}>
          <img src={catImage} alt="Nyan Cat" className="nyan-cat-img" />
        </button>
      </div>
      <p className="hint">Tap!</p>
    </main>
  )
}

export default App

