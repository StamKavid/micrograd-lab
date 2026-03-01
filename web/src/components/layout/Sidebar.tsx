import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '../../store/uiStore'
import { HyperparamPanel } from '../controls/HyperparamPanel'
import { PlaybackControls } from '../controls/PlaybackControls'

export function Sidebar() {
  const { sidebarOpen } = useUIStore()

  return (
    <AnimatePresence mode="wait">
      {sidebarOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 320, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="h-full border-r border-ink/[0.06] bg-paper flex flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <HyperparamPanel />
          </div>
          <div className="border-t border-ink/[0.06] p-4">
            <PlaybackControls />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
