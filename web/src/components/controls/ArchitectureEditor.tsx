import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'

export function ArchitectureEditor() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()
  const layers = config.hiddenLayers

  const updateLayer = (idx: number, value: number) => {
    const next = [...layers]
    next[idx] = value
    updateConfig({ hiddenLayers: next })
  }

  const addLayer = () => {
    if (layers.length < 4) {
      updateConfig({ hiddenLayers: [...layers, 8] })
    }
  }

  const removeLayer = (idx: number) => {
    if (layers.length > 1) {
      updateConfig({ hiddenLayers: layers.filter((_, i) => i !== idx) })
    }
  }

  return (
    <div className="space-y-2">
      {/* Visual architecture display */}
      <div className="flex items-center justify-center gap-1.5 py-3">
        {/* Input */}
        <div className="flex flex-col items-center">
          <div className="w-9 h-9 rounded-md bg-slate/10 border border-slate/20 flex items-center justify-center text-[10px] font-mono text-slate">
            {config.inputSize}
          </div>
          <span className="text-[9px] text-ink-muted mt-0.5">in</span>
        </div>

        {layers.map((size, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="text-ink-muted text-xs">&rarr;</span>
            <div className="flex flex-col items-center">
              <div className="relative group">
                <select
                  value={size}
                  onChange={(e) => updateLayer(i, parseInt(e.target.value))}
                  className="w-10 h-9 rounded-md bg-forest/10 border border-forest/20 text-center text-[10px] font-mono text-forest appearance-none cursor-pointer hover:bg-forest/15 transition-subtle"
                >
                  {[1, 2, 4, 8, 16, 32].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                {layers.length > 1 && (
                  <button
                    onClick={() => removeLayer(i)}
                    className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-terracotta text-[8px] text-cream items-center justify-center hidden group-hover:flex"
                  >
                    &times;
                  </button>
                )}
              </div>
              <span className="text-[9px] text-ink-muted mt-0.5">h{i + 1}</span>
            </div>
          </div>
        ))}

        {/* Output */}
        <span className="text-ink-muted text-xs">&rarr;</span>
        <div className="flex flex-col items-center">
          <div className="w-9 h-9 rounded-md bg-copper/10 border border-copper/20 flex items-center justify-center text-[10px] font-mono text-copper">
            1
          </div>
          <span className="text-[9px] text-ink-muted mt-0.5">out</span>
        </div>
      </div>

      {/* Add layer button */}
      {layers.length < 4 && (
        <button
          onClick={addLayer}
          className="w-full py-1.5 rounded-md border border-dashed border-ink/10 text-[10px] text-ink-muted hover:border-ink/20 hover:text-ink-light transition-subtle"
        >
          + Add Layer
        </button>
      )}
    </div>
  )
}
