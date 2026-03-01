import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DatasetSelect } from './DatasetSelect'
import { ArchitectureEditor } from './ArchitectureEditor'
import { LearningRateSlider } from './LearningRateSlider'
import { ActivationSelect } from './ActivationSelect'
import { OptimizerSelect } from './OptimizerSelect'
import { LRSchedulerSelect } from './LRSchedulerSelect'
import { BatchSizeSlider } from './BatchSizeSlider'
import { LossFunctionSelect } from './LossFunctionSelect'
import { RegularizationPanel } from './RegularizationPanel'
import { EpochSlider } from './EpochSlider'
import { InitializationSelect } from './InitializationSelect'
import { GradientClipSlider } from './GradientClipSlider'
import { InfoTooltip } from '../shared/InfoTooltip'

interface AccordionItemProps {
  title: string
  tooltipId?: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function AccordionItem({ title, tooltipId, isOpen, onToggle, children }: AccordionItemProps) {
  return (
    <div className="border-b border-ink/[0.06] last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-2.5 text-xs transition-subtle"
      >
        <span className="flex items-center gap-1 font-serif italic text-sm text-ink whitespace-nowrap">
          {title}
          {tooltipId && <InfoTooltip id={tooltipId} />}
        </span>
        <span className="text-ink-muted text-base leading-none">
          {isOpen ? '\u2212' : '+'}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden"
          >
            <div className="pb-3 space-y-2.5">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function HyperparamPanel() {
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(['dataset', 'architecture', 'training'])
  )

  const toggle = (id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div>
      <AccordionItem title="Dataset" isOpen={openSections.has('dataset')} onToggle={() => toggle('dataset')}>
        <DatasetSelect />
      </AccordionItem>

      <AccordionItem title="Architecture" tooltipId="architecture" isOpen={openSections.has('architecture')} onToggle={() => toggle('architecture')}>
        <ArchitectureEditor />
        <ActivationSelect />
        <InitializationSelect />
      </AccordionItem>

      <AccordionItem title="Training" tooltipId="learningRate" isOpen={openSections.has('training')} onToggle={() => toggle('training')}>
        <LearningRateSlider />
        <OptimizerSelect />
        <LRSchedulerSelect />
        <BatchSizeSlider />
        <EpochSlider />
      </AccordionItem>

      <AccordionItem title="Loss & Regularization" tooltipId="lossFunction" isOpen={openSections.has('loss')} onToggle={() => toggle('loss')}>
        <LossFunctionSelect />
        <RegularizationPanel />
        <GradientClipSlider />
      </AccordionItem>
    </div>
  )
}
