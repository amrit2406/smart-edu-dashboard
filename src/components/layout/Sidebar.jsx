import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  HiOutlineHome,
  HiOutlineBookOpen,
  HiOutlineVideoCamera,
  HiOutlineClipboardList,
  HiOutlineAcademicCap,
  HiOutlineUsers,
  HiOutlineChatAlt2,
  HiOutlineChartBar,
  HiOutlineLightBulb,
  HiOutlineTrendingUp,
  HiOutlineSparkles,
} from 'react-icons/hi'
import { cn } from '@/utils/helpers'

const iconMap = {
  dashboard: HiOutlineHome,
  topics: HiOutlineBookOpen,
  lectures: HiOutlineVideoCamera,
  assignments: HiOutlineClipboardList,
  assessments: HiOutlineAcademicCap,
  students: HiOutlineUsers,
  feedback: HiOutlineChatAlt2,
  tests: HiOutlineAcademicCap,
  weakTopics: HiOutlineLightBulb,
  analytics: HiOutlineChartBar,
  tutor: HiOutlineSparkles,
  leaderboard: HiOutlineTrendingUp,
}

export function Sidebar({ links, isOpen, onClose }) {
  const location = useLocation()

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ duration: 0.2 }}
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50',
          'w-64 bg-white border-r border-neutral-200',
          'flex flex-col',
          'lg:!translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-neutral-100">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">SE</span>
            </div>
            <span className="font-bold text-lg text-neutral-900">SmartEdu</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {links.map((link) => {
              const Icon = iconMap[link.icon] || HiOutlineHome
              const isActive = location.pathname === link.path
              
              return (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    onClick={onClose}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg',
                      'text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                    )}
                  >
                    <Icon className={cn(
                      'h-5 w-5',
                      isActive ? 'text-primary-500' : 'text-neutral-400'
                    )} />
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-500"
                      />
                    )}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-100">
          <div className="p-4 rounded-lg bg-primary-50">
            <p className="text-xs font-medium text-primary-700">Need help?</p>
            <p className="text-xs text-primary-600 mt-1">Check our documentation</p>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

export default Sidebar
