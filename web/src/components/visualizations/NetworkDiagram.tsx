import { useMemo } from 'react'
import { useVisualizationStore } from '../../store/visualizationStore'
import { useTrainingStore } from '../../store/trainingStore'

function weightColor(w: number): string {
  const t = Math.tanh(w * 2)
  if (t > 0) return `rgba(45,106,79,${Math.abs(t) * 0.6 + 0.1})`  // forest
  return `rgba(199,91,63,${Math.abs(t) * 0.6 + 0.1})`              // terracotta
}

export function NetworkDiagram() {
  const { weights } = useVisualizationStore()
  const { config } = useTrainingStore()

  const layers = useMemo(() => {
    return [config.inputSize, ...config.hiddenLayers, 1]
  }, [config.inputSize, config.hiddenLayers])

  const svgWidth = 320
  const svgHeight = 220
  const layerSpacing = svgWidth / (layers.length + 1)

  const positions = layers.map((size, li) => {
    const x = layerSpacing * (li + 1)
    return Array.from({ length: size }, (_, ni) => {
      const spacing = Math.min(svgHeight / (size + 1), 30)
      const totalHeight = (size - 1) * spacing
      const y = (svgHeight - totalHeight) / 2 + ni * spacing
      return { x, y }
    })
  })

  return (
    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full">
      {/* Connections */}
      {positions.map((layerPos, li) => {
        if (li === 0) return null
        const prevPos = positions[li - 1]
        return layerPos.map((pos, ni) =>
          prevPos.map((prevP, pi) => {
            const w = weights?.layers[li - 1]?.weights[ni]?.[pi] ?? 0
            return (
              <line
                key={`${li}-${ni}-${pi}`}
                x1={prevP.x}
                y1={prevP.y}
                x2={pos.x}
                y2={pos.y}
                stroke={weightColor(w)}
                strokeWidth={Math.min(Math.abs(w) * 1.5 + 0.3, 2.5)}
              />
            )
          })
        )
      })}

      {/* Neurons */}
      {positions.map((layerPos, li) =>
        layerPos.map((pos, ni) => (
          <g key={`${li}-${ni}`}>
            <circle
              cx={pos.x}
              cy={pos.y}
              r={li === 0 || li === layers.length - 1 ? 6 : 5}
              fill={
                li === 0
                  ? 'rgba(44,62,80,0.15)'   // slate input
                  : li === layers.length - 1
                  ? 'rgba(184,115,51,0.2)'   // copper output
                  : 'rgba(45,106,79,0.15)'   // forest hidden
              }
              stroke={
                li === 0
                  ? '#2C3E50'
                  : li === layers.length - 1
                  ? '#B87333'
                  : '#2D6A4F'
              }
              strokeWidth={1}
            />
          </g>
        ))
      )}

      {/* Layer labels */}
      {layers.map((_, li) => (
        <text
          key={li}
          x={positions[li][0].x}
          y={svgHeight - 4}
          textAnchor="middle"
          fill="#A39E93"
          fontSize={8}
          fontFamily="IBM Plex Mono, monospace"
        >
          {li === 0 ? 'input' : li === layers.length - 1 ? 'output' : `h${li}`}
        </text>
      ))}
    </svg>
  )
}
