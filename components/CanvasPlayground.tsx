'use client'

import { useEffect, useRef, useState } from 'react'

type FilterMode = 'ASCII' | 'MOSAIC' | 'MATRIX' | 'DOTS' | 'DITHER'

const filters: FilterMode[] = ['ASCII', 'MOSAIC', 'MATRIX', 'DOTS', 'DITHER']

export default function CanvasPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [filter, setFilter] = useState<FilterMode>('ASCII')
  const [color, setColor] = useState(true)
  const [split, setSplit] = useState(53)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const width = 900
    const height = 560
    const pixel = window.devicePixelRatio || 1
    let active = true
    canvas.width = width * pixel
    canvas.height = height * pixel
    canvas.style.aspectRatio = `${width}/${height}`
    context.scale(pixel, pixel)

    const draw = (time = 0) => {
      const gradient = context.createLinearGradient(0, 0, width, height)
      gradient.addColorStop(0, color ? '#293cff' : '#242424')
      gradient.addColorStop(.52, color ? '#151515' : '#111111')
      gradient.addColorStop(1, color ? '#f4f4f4' : '#555555')
      context.fillStyle = gradient
      context.fillRect(0, 0, width, height)

      const glow = context.createRadialGradient(width * .66, height * .37, 10, width * .66, height * .37, 260)
      glow.addColorStop(0, color ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.38)')
      glow.addColorStop(1, 'rgba(255,255,255,0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      context.save()
      context.translate(width * .64, height * .44)
      context.rotate(-.08 + Math.sin(time / 2000) * .03)
      context.fillStyle = color ? '#f5f5f5' : '#dadada'
      context.beginPath()
      context.arc(0, -80, 74, 0, Math.PI * 2)
      context.fill()
      context.fillRect(-110, -8, 220, 205)
      context.restore()

      context.strokeStyle = 'rgba(255,255,255,.16)'
      context.lineWidth = 1
      for (let x = 0; x < width; x += 45) { context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke() }
      for (let y = 0; y < height; y += 45) { context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke() }

      if (filter === 'ASCII') {
        context.fillStyle = 'rgba(245,245,245,.55)'
        context.font = '12px monospace'
        for (let y = 22; y < height; y += 17) for (let x = 18; x < width; x += 13) context.fillText((x + y) % 3 ? '.' : '#', x, y)
      }
      if (filter === 'MOSAIC') {
        context.fillStyle = 'rgba(255,255,255,.12)'
        for (let y = 0; y < height; y += 32) for (let x = 0; x < width; x += 32) context.fillRect(x + 2, y + 2, 27, 27)
      }
      if (filter === 'MATRIX') {
        context.fillStyle = 'rgba(255,255,255,.65)'
        context.font = '11px monospace'
        for (let x = 10; x < width; x += 24) context.fillText(String(Math.floor((time / 80 + x) % 10)), x, (time / 8 + x * 6) % height)
      }
      if (filter === 'DOTS' || filter === 'DITHER') {
        context.fillStyle = 'rgba(255,255,255,.34)'
        for (let y = 8; y < height; y += 14) for (let x = 8; x < width; x += 14) context.fillRect(x, y, filter === 'DOTS' ? 3 : ((x + y) % 3) + 1, filter === 'DOTS' ? 3 : ((x + y) % 3) + 1)
      }
      if (active) requestAnimationFrame(draw)
    }
    const frame = requestAnimationFrame(draw)
    return () => { active = false; cancelAnimationFrame(frame) }
  }, [color, filter])

  return <div className="playground">
    <div className="playground-toolbar">
      <div className="filter-pills">{filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
      <button className="mode-toggle" onClick={() => setColor((value) => !value)} aria-pressed={!color}><span className={color ? 'mode-dot color' : 'mode-dot'} />{color ? 'COLOR' : 'MONO'}</button>
    </div>
    <div className="canvas-frame" onPointerMove={(event) => { if (event.buttons === 1) { const rect = event.currentTarget.getBoundingClientRect(); setSplit(Math.max(8, Math.min(92, ((event.clientX - rect.left) / rect.width) * 100))) } }}>
      <canvas ref={canvasRef} aria-label="Interactive image processing playground" />
      <div className="canvas-label label-left">RAW SIGNAL</div><div className="canvas-label label-right">{filter} PASS</div>
      <div className="split-mask" style={{ width: `${split}%` }}><div className="split-copy">ORIGINAL</div></div>
      <div className="split-handle" style={{ left: `${split}%` }} role="slider" aria-label="Image comparison split" aria-valuemin={8} aria-valuemax={92} aria-valuenow={Math.round(split)} tabIndex={0} onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId) }} onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) { const rect = event.currentTarget.parentElement?.getBoundingClientRect(); if (rect) setSplit(Math.max(8, Math.min(92, ((event.clientX - rect.left) / rect.width) * 100))) } }}><span /></div>
    </div>
    <div className="playground-footer"><span>LIVE CANVAS / 60 FPS</span><span>DRAG THE DIVIDER TO COMPARE</span></div>
  </div>
}
