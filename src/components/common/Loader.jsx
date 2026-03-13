import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

export function Loader({ size = 'md', className }) {
  const sizeVariants = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  }

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className={cn(
        'rounded-full border-2 border-neutral-200 border-t-primary-500',
        sizeVariants[size],
        className
      )}
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-4">
        <Loader size="lg" />
        <p className="text-sm text-neutral-500">Loading...</p>
      </div>
    </div>
  )
}

export function OverlayLoader({ message = 'Loading...' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4">
        <Loader size="xl" />
        <p className="text-neutral-600 font-medium">{message}</p>
      </div>
    </motion.div>
  )
}

export default Loader
