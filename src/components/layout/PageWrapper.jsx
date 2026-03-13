import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export function PageWrapper({
  children,
  title,
  description,
  actions,
  className,
}) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
      className={cn('max-w-7xl mx-auto', className)}
    >
      {/* Page header */}
      {(title || actions) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            {title && (
              <h1 className="text-2xl font-bold text-neutral-900">{title}</h1>
            )}
            {description && (
              <p className="text-neutral-500 mt-1">{description}</p>
            )}
          </div>
          {actions && (
            <div className="flex items-center gap-3">{actions}</div>
          )}
        </div>
      )}

      {/* Page content */}
      {children}
    </motion.div>
  )
}

export default PageWrapper
