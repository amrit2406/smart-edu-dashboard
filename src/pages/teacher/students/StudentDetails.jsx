import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineArrowLeft, HiOutlineMail, HiOutlinePhone } from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { PerformanceChart } from '@/components/charts/PerformanceChart'
import { ProgressChart } from '@/components/charts/ProgressChart'
import { getInitials } from '@/utils/helpers'

// Mock student data
const studentData = {
  id: '1',
  name: 'Emma Wilson',
  email: 'emma.wilson@edu.com',
  phone: '+1 234 567 8900',
  grade: 'Grade 12',
  section: 'A',
  rank: 1,
  totalStudents: 45,
  stats: {
    avgScore: 92,
    attendance: 98,
    assignmentsCompleted: 22,
    totalAssignments: 24,
    testsCompleted: 8,
    totalTests: 8,
  },
  performanceData: [
    { month: 'Jan', score: 88, attendance: 95 },
    { month: 'Feb', score: 90, attendance: 98 },
    { month: 'Mar', score: 85, attendance: 96 },
    { month: 'Apr', score: 92, attendance: 100 },
    { month: 'May', score: 95, attendance: 98 },
    { month: 'Jun', score: 92, attendance: 98 },
  ],
  recentActivities: [
    { type: 'test', title: 'Algorithm Analysis Test', score: 95, date: '2024-03-10' },
    { type: 'assignment', title: 'Data Structures Assignment 2', score: 88, date: '2024-03-08' },
    { type: 'test', title: 'Quiz 3: Linked Lists', score: 92, date: '2024-03-05' },
  ],
}

export function StudentDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const student = studentData // In real app, fetch based on id

  return (
    <PageWrapper
      title={
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/teacher/students')}
            className="p-2 rounded-lg hover:bg-neutral-100"
          >
            <HiOutlineArrowLeft className="h-5 w-5" />
          </button>
          <span>Student Details</span>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Profile */}
        <Card>
          <div className="text-center">
            <div className="h-20 w-20 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-700">
                {getInitials(student.name)}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900">{student.name}</h3>
            <p className="text-sm text-neutral-500">{student.grade} - Section {student.section}</p>
            
            <div className="mt-4 p-4 rounded-lg bg-primary-50">
              <p className="text-sm text-primary-600">Current Rank</p>
              <p className="text-3xl font-bold text-primary-700">
                #{student.rank} <span className="text-sm font-normal">of {student.totalStudents}</span>
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50">
              <HiOutlineMail className="h-5 w-5 text-neutral-400" />
              <span className="text-sm text-neutral-600">{student.email}</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50">
              <HiOutlinePhone className="h-5 w-5 text-neutral-400" />
              <span className="text-sm text-neutral-600">{student.phone}</span>
            </div>
          </div>

          <div className="mt-6">
            <Button variant="outline" fullWidth>
              Send Message
            </Button>
          </div>
        </Card>

        {/* Performance Stats */}
        <Card className="lg:col-span-2">
          <h3 className="font-semibold text-neutral-900 mb-4">Performance Overview</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <ProgressChart value={student.stats.avgScore} size={80} label="Avg Score" />
            </div>
            <div className="text-center">
              <ProgressChart value={student.stats.attendance} size={80} label="Attendance" color="#22c55e" />
            </div>
            <div className="p-4 rounded-lg bg-neutral-50 text-center">
              <p className="text-2xl font-bold text-neutral-900">
                {student.stats.assignmentsCompleted}/{student.stats.totalAssignments}
              </p>
              <p className="text-xs text-neutral-500">Assignments</p>
            </div>
            <div className="p-4 rounded-lg bg-neutral-50 text-center">
              <p className="text-2xl font-bold text-neutral-900">
                {student.stats.testsCompleted}/{student.stats.totalTests}
              </p>
              <p className="text-xs text-neutral-500">Tests</p>
            </div>
          </div>

          <PerformanceChart data={student.performanceData} height={200} />
        </Card>

        {/* Recent Activities */}
        <Card className="lg:col-span-3">
          <h3 className="font-semibold text-neutral-900 mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {student.recentActivities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-lg bg-neutral-50"
              >
                <div className="flex items-center gap-4">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                    activity.type === 'test' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                  }`}>
                    <span className="text-xs font-bold uppercase">{activity.type[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900 text-sm">{activity.title}</p>
                    <p className="text-xs text-neutral-500">{activity.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-neutral-900">{activity.score}%</p>
                  <p className={`text-xs ${activity.score >= 90 ? 'text-green-600' : activity.score >= 70 ? 'text-amber-600' : 'text-red-600'}`}>
                    {activity.score >= 90 ? 'Excellent' : activity.score >= 70 ? 'Good' : 'Needs Improvement'}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </PageWrapper>
  )
}

export default StudentDetails
