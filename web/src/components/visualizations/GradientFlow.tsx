import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts'
import { useTrainingStore } from '../../store/trainingStore'

function gradColor(value: number): string {
  if (value < 0.001) return '#C75B3F' // terracotta - vanishing
  if (value > 1.0) return '#B87333'   // copper - exploding
  return '#2D6A4F'                      // forest - healthy
}

export function GradientFlow() {
  const { currentResult } = useTrainingStore()

  if (!currentResult || currentResult.gradientNorms.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-ink-muted text-xs">
        Gradient flow will appear here
      </div>
    )
  }

  const data = currentResult.gradientNorms.map((norm, i) => ({
    layer: `Layer ${i + 1}`,
    gradNorm: norm,
  }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.06)" />
        <XAxis
          dataKey="layer"
          tick={{ fill: '#A39E93', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          stroke="rgba(26,26,26,0.1)"
        />
        <YAxis
          tick={{ fill: '#A39E93', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          stroke="rgba(26,26,26,0.1)"
          scale="log"
          domain={['auto', 'auto']}
          allowDataOverflow
        />
        <Tooltip
          contentStyle={{
            background: '#FDFCFA',
            border: '1px solid rgba(26,26,26,0.1)',
            borderRadius: 8,
            fontSize: 11,
            fontFamily: 'IBM Plex Mono',
          }}
          formatter={(value: number) => [value.toExponential(2), 'Mean |grad|']}
        />
        <Bar dataKey="gradNorm" radius={[4, 4, 0, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={gradColor(entry.gradNorm)} fillOpacity={0.75} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
