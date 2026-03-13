import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlinePlus,
  HiOutlineAcademicCap,
  HiOutlineClock,
  HiOutlineUsers,
  HiOutlineChartBar,
} from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { formatDate, formatDuration } from '@/utils/formatters'

const mockTests = [
  {
    id: '1',
    title: 'Mid-Term Examination',
    topic: 'Data Structures',
    scheduledAt: new Date(Date.now() + 86400000 * 5).toISOString(),
    duration: 120,
    totalMarks: 100,
    questions: 25,
    attempted: 0,
    total: 45,
    averageScore: null,
    status: 'upcoming',
  },
  {
    id: '2',
    title: 'Quiz 3: Linked Lists',
    topic: 'Data Structures',
    scheduledAt: new Date(Date.now() - 86400000).toISOString(),
    duration: 30,
    totalMarks: 25,
    questions: 10,
    attempted: 42,
    total: 45,
    averageScore: 78,
    status: 'completed',
  },
  {
    id: '3',
    title: 'Algorithm Analysis Test',
    topic: 'Algorithms',
    scheduledAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    duration: 60,
    totalMarks: 50,
    questions: 15,
    attempted: 45,
    total: 45,
    averageScore: 72,
    status: 'completed',
  },
]

const statusColors = {
  upcoming: 'bg-blue-100 text-blue-700',
  ongoing: 'bg-green-100 text-green-700',
  completed: 'bg-neutral-100 text-neutral-700',
}

export function ManageTests() {
  const [tests] = useState(mockTests)

  return (
    <PageWrapper
      title="Assessments"
      description="Create and manage tests and quizzes"
      actions={
        <Link to="/teacher/assessments/create">
          <Button icon={HiOutlinePlus}>Create Test</Button>
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {tests.map((test, index) => (
          <motion.div
            key={test.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card hover className="h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-primary-100">
                  <HiOutlineAcademicCap className="h-6 w-6 text-primary-600" />
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColors[test.status]}`}>
                  {test.status}
                </span>
              </div>

              <h3 className="font-semibold text-neutral-900 mb-1">{test.title}</h3>
              <p className="text-sm text-neutral-500 mb-4">{test.topic}</p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-lg bg-neutral-50">
                  <p className="text-xs text-neutral-500">Questions</p>
                  <p className="font-semibold text-neutral-900">{test.questions}</p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50">
                  <p className="text-xs text-neutral-500">Total Marks</p>
                  <p className="font-semibold text-neutral-900">{test.totalMarks}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 mb-4">
                <span className="flex items-center gap-1">
                  <HiOutlineClock className="h-4 w-4" />
                  {formatDuration(test.duration)}
                </span>
                <span className="flex items-center gap-1">
                  <HiOutlineUsers className="h-4 w-4" />
                  {test.attempted}/{test.total}
                </span>
                {test.averageScore && (
                  <span className="flex items-center gap-1">
                    <HiOutlineChartBar className="h-4 w-4" />
                    Avg: {test.averageScore}%
                  </span>
                )}
              </div>

              <div className="pt-4 border-t border-neutral-100">
                <p className="text-sm text-neutral-500">
                  {test.status === 'upcoming' ? 'Scheduled for ' : 'Conducted on '}
                  <span className="font-medium text-neutral-700">{formatDate(test.scheduledAt)}</span>
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  )
}

export default ManageTests
