import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'
import { useTrainingStore } from '../../store/trainingStore'

export function LossCurve() {
  const { history } = useTrainingStore()

  const data = history.map((r) => ({
    epoch: r.epoch,
    loss: r.loss,
    accuracy: r.accuracy * 100,
    lr: r.lr,
  }))

  if (data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-ink-muted text-xs">
        Training data will appear here
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 40, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.06)" />
        <XAxis
          dataKey="epoch"
          tick={{ fill: '#A39E93', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          stroke="rgba(26,26,26,0.1)"
        />
        <YAxis
          yAxisId="loss"
          tick={{ fill: '#A39E93', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          stroke="rgba(26,26,26,0.1)"
        />
        <YAxis
          yAxisId="accuracy"
          orientation="right"
          domain={[0, 100]}
          tick={{ fill: '#A39E93', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          stroke="rgba(26,26,26,0.1)"
        />
        <Tooltip
          contentStyle={{
            background: '#FDFCFA',
            border: '1px solid rgba(26,26,26,0.1)',
            borderRadius: 8,
            fontSize: 11,
            fontFamily: 'IBM Plex Mono',
            color: '#1A1A1A',
          }}
          labelStyle={{ color: '#6B6459' }}
        />
        <Legend
          wrapperStyle={{ fontSize: 10, fontFamily: 'Source Sans 3' }}
        />
        <Line
          yAxisId="loss"
          type="monotone"
          dataKey="loss"
          stroke="#C75B3F"
          strokeWidth={1.5}
          dot={false}
          name="Loss"
        />
        <Line
          yAxisId="accuracy"
          type="monotone"
          dataKey="accuracy"
          stroke="#2D6A4F"
          strokeWidth={1.5}
          dot={false}
          name="Accuracy %"
        />
        <Line
          yAxisId="loss"
          type="monotone"
          dataKey="lr"
          stroke="#B87333"
          strokeWidth={1}
          strokeDasharray="4 4"
          dot={false}
          name="LR"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
