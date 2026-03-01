import { useRef, useEffect } from 'react'
import { useVisualizationStore } from '../../store/visualizationStore'

// Warm color interpolation: terracotta (negative) → cream → forest (positive)
function scoreToColor(score: number): [number, number, number] {
  const t = Math.tanh(score * 2)
  if (t > 0) {
    // Forest: #2D6A4F
    return [
      Math.round(27 + t * (45 - 27)),
      Math.round(30 + t * (106 - 30)),
      Math.round(36 + t * (79 - 36)),
    ]
  } else {
    // Terracotta: #C75B3F
    const s = -t
    return [
      Math.round(27 + s * (199 - 27)),
      Math.round(30 + s * (91 - 30)),
      Math.round(36 + s * (63 - 36)),
    ]
  }
}

export function DecisionBoundary() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { boundary, datasetPoints } = useVisualizationStore()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const rect = container.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    const width = rect.width
    const height = rect.height
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    const ctx = canvas.getContext('2d')!
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, width, height)

    if (boundary) {
      const { grid, gridSize, xMin, xMax, yMin, yMax } = boundary
      const cellW = width / gridSize
      const cellH = height / gridSize

      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          const score = grid[i * gridSize + j]
          const [r, g, b] = scoreToColor(score)
          ctx.fillStyle = `rgba(${r},${g},${b},0.55)`
          ctx.fillRect(j * cellW, i * cellH, cellW + 1, cellH + 1)
        }
      }

      // Decision boundary contour line
      ctx.strokeStyle = 'rgba(245,240,232,0.5)'
      ctx.lineWidth = 1.5
      ctx.setLineDash([4, 4])
      for (let i = 0; i < gridSize - 1; i++) {
        for (let j = 0; j < gridSize - 1; j++) {
          const s00 = grid[i * gridSize + j]
          const s01 = grid[i * gridSize + j + 1]
          const s10 = grid[(i + 1) * gridSize + j]
          if ((s00 > 0) !== (s01 > 0) || (s00 > 0) !== (s10 > 0)) {
            const x = (j + 0.5) * cellW
            const y = (i + 0.5) * cellH
            ctx.beginPath()
            ctx.arc(x, y, 1, 0, Math.PI * 2)
            ctx.stroke()
          }
        }
      }
      ctx.setLineDash([])

      // Data points
      if (datasetPoints) {
        const { X, y } = datasetPoints
        for (let i = 0; i < X.length; i++) {
          const px = ((X[i][0] - xMin) / (xMax - xMin)) * width
          const py = ((yMax - X[i][1]) / (yMax - yMin)) * height

          ctx.beginPath()
          ctx.arc(px, py, 3.5, 0, Math.PI * 2)
          ctx.fillStyle = y[i] === 1
            ? 'rgba(45, 106, 79, 0.9)'  // forest
            : 'rgba(199, 91, 63, 0.9)'   // terracotta
          ctx.fill()
          ctx.strokeStyle = 'rgba(253,252,250,0.7)'
          ctx.lineWidth = 0.8
          ctx.stroke()
        }
      }
    } else {
      // No boundary yet — just draw data points
      if (datasetPoints) {
        const { X, y } = datasetPoints
        let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity
        for (const [x, vy] of X) {
          if (x < xMin) xMin = x; if (x > xMax) xMax = x
          if (vy < yMin) yMin = vy; if (vy > yMax) yMax = vy
        }
        const pad = 0.2
        xMin -= (xMax - xMin) * pad; xMax += (xMax - xMin) * pad
        yMin -= (yMax - yMin) * pad; yMax += (yMax - yMin) * pad

        for (let i = 0; i < X.length; i++) {
          const px = ((X[i][0] - xMin) / (xMax - xMin)) * width
          const py = ((yMax - X[i][1]) / (yMax - yMin)) * height
          ctx.beginPath()
          ctx.arc(px, py, 3.5, 0, Math.PI * 2)
          ctx.fillStyle = y[i] === 1 ? 'rgba(45, 106, 79, 0.9)' : 'rgba(199, 91, 63, 0.9)'
          ctx.fill()
          ctx.strokeStyle = 'rgba(253,252,250,0.5)'
          ctx.lineWidth = 0.8
          ctx.stroke()
        }
      }
    }
  }, [boundary, datasetPoints])

  return (
    <div ref={containerRef} className="w-full h-full rounded-card overflow-hidden relative bg-slate-deep">
      <canvas ref={canvasRef} className="absolute inset-0" />
      {!boundary && !datasetPoints && (
        <div className="absolute inset-0 flex items-center justify-center text-cream/30 text-sm font-sans">
          Press Play to start training
        </div>
      )}
    </div>
  )
}
