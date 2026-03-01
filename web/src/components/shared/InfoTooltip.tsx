import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { tooltips } from '../../data/educationalContent'

interface InfoTooltipProps {
  id: string
  className?: string
}

export function InfoTooltip({ id, className }: InfoTooltipProps) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  const tip = tooltips[id]
  if (!tip) return null

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setPos({
        top: rect.top,
        left: rect.left + rect.width / 2,
      })
    }
  }, [open])

  return (
    <span className={`relative inline-flex ${className ?? ''}`}>
      <button
        ref={buttonRef}
        className="ml-1 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-ink/10 text-[11px] text-ink-muted hover:border-ink/20 hover:text-ink-light transition-subtle"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => { e.stopPropagation(); setOpen(!open) }}
      >
        ?
      </button>
      {createPortal(
        <AnimatePresence>
          {open && pos && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              style={{
                position: 'fixed',
                top: pos.top,
                left: pos.left,
                transform: 'translate(-50%, -100%)',
                marginTop: -8,
              }}
              className="z-[100] w-64 card p-3 shadow-elevated pointer-events-none"
            >
              <p className="text-xs font-semibold text-ink mb-1">{tip.title}</p>
              <p className="text-[11px] text-ink-light leading-relaxed">{tip.description}</p>
              {tip.quote && (
                <p className="mt-2 text-[10px] italic text-copper border-l-2 border-copper/30 pl-2">
                  {tip.quote}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </span>
  )
}
