import { cn } from '../../lib/utils'

interface SliderWithLabelProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  displayValue?: string
  className?: string
  logarithmic?: boolean
}

export function SliderWithLabel({
  label,
  value,
  min,
  max,
  step,
  onChange,
  displayValue,
  className,
  logarithmic,
}: SliderWithLabelProps) {
  const sliderValue = logarithmic ? Math.log10(value) : value
  const sliderMin = logarithmic ? Math.log10(min) : min
  const sliderMax = logarithmic ? Math.log10(max) : max
  const sliderStep = logarithmic ? 0.01 : step

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseFloat(e.target.value)
    const actual = logarithmic ? 10 ** raw : raw
    onChange(actual)
  }

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-ink-light font-sans">{label}</span>
        <span className="font-mono text-terracotta text-[11px]">
          {displayValue ?? (typeof value === 'number' ? value.toPrecision(3) : value)}
        </span>
      </div>
      <input
        type="range"
        min={sliderMin}
        max={sliderMax}
        step={sliderStep}
        value={sliderValue}
        onChange={handleChange}
        className="w-full"
      />
    </div>
  )
}
