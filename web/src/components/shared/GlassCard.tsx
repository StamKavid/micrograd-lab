import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  dark?: boolean
  inset?: boolean
  onClick?: () => void
}

export function GlassCard({ children, className, hover, dark, inset, onClick }: CardProps) {
  return (
    <motion.div
      className={cn(
        dark ? 'card-dark' : inset ? 'card-inset' : 'card',
        'p-4',
        hover && 'cursor-pointer transition-subtle hover:shadow-card-hover',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      whileHover={hover ? { y: -2 } : undefined}
      whileTap={onClick ? { scale: 0.99 } : undefined}
    >
      {children}
    </motion.div>
  )
}

// Re-export with the name other components expect
export { GlassCard as Card }
