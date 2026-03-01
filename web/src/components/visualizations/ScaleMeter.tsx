import { useTrainingStore } from '../../store/trainingStore'
import { formatParamCount } from '../../lib/utils'
import { InfoTooltip } from '../shared/InfoTooltip'

export function ScaleMeter() {
  const { currentResult } = useTrainingStore()
  const paramCount = currentResult?.paramCount ?? 0

  return (
    <div className="hidden md:flex items-center gap-2 text-[10px] font-mono">
      <span className="text-ink font-medium">{formatParamCount(paramCount)}</span>
      <span className="text-ink-muted">&mdash;</span>
      <span className="text-ink-muted">GPT-2: 124M</span>
      <span className="text-ink-muted">&mdash;</span>
      <span className="text-ink-muted">GPT-4: 1.8T</span>
      <span className="text-ink-muted">&mdash;</span>
      <span className="font-sans italic text-copper text-[11px]">Same algorithm</span>
      <InfoTooltip id="paramCount" />
    </div>
  )
}
