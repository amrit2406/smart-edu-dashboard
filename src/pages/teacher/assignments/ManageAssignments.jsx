import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlinePlus,
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineUsers,
  HiOutlineCheckCircle,
} from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { formatDate } from '@/utils/formatters'

const mockAssignments = [
  {
    id: '1',
    title: 'Data Structures Assignment 1',
    topic: 'Arrays and Linked Lists',
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
    totalMarks: 100,
    submitted: 35,
    total: 45,
    graded: 20,
    status: 'active',
  },
  {
    id: '2',
    title: 'Algorithm Analysis',
    topic: 'Time Complexity',
    dueDate: new Date(Date.now() + 86400000 * 7).toISOString(),
    totalMarks: 50,
    submitted: 0,
    total: 45,
    graded: 0,
    status: 'active',
  },
  {
    id: '3',
    title: 'Database Design Project',
    topic: 'Normalization',
    dueDate: new Date(Date.now() - 86400000 * 2).toISOString(),
    totalMarks: 100,
    submitted: 38,
    total: 38,
    graded: 38,
    status: 'completed',
  },
]

const statusColors = {
  active: 'bg-green-100 text-green-700',
  completed: 'bg-neutral-100 text-neutral-700',
  draft: 'bg-amber-100 text-amber-700',
}

export function ManageAssignments() {
  const [assignments] = useState(mockAssignments)

  return (
    <PageWrapper
      title="Assignments"
      description="Create and manage student assignments"
      actions={
        <Link to="/teacher/assignments/create">
          <Button icon={HiOutlinePlus}>Create Assignment</Button>
        </Link>
      }
    >
      <div className="space-y-4">
        {assignments.map((assignment, index) => (
          <motion.div
            key={assignment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card hover>
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Icon */}
                <div className="p-3 rounded-xl bg-primary-100 self-start">
                  <HiOutlineClipboardList className="h-6 w-6 text-primary-600" />
                </div>

                {/* Main Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-neutral-900">{assignment.title}</h3>
                      <p className="text-sm text-neutral-500">{assignment.topic}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColors[assignment.status]}`}>
                      {assignment.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-neutral-500">
                      <HiOutlineClock className="h-4 w-4" />
                      Due: {formatDate(assignment.dueDate)}
                    </span>
                    <span className="flex items-center gap-1 text-neutral-500">
                      <HiOutlineUsers className="h-4 w-4" />
                      {assignment.submitted}/{assignment.total} submitted
                    </span>
                    <span className="flex items-center gap-1 text-neutral-500">
                      <HiOutlineCheckCircle className="h-4 w-4" />
                      {assignment.graded} graded
                    </span>
                  </div>
                </div>

                {/* Progress & Actions */}
                <div className="flex items-center gap-4">
                  <div className="w-32">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-neutral-500">Progress</span>
                      <span className="font-medium text-neutral-900">
                        {Math.round((assignment.submitted / assignment.total) * 100)}%
                      </span>
                    </div>
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="h-full bg-primary-500 rounded-full"
                      />
                    </div>
                  </div>

                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  )
}

export default ManageAssignments
