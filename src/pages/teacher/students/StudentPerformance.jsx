import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineSearch, HiOutlineChevronRight, HiOutlineTrendingUp, HiOutlineTrendingDown } from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { PerformanceChart } from '@/components/charts/PerformanceChart'
import { analyticsService } from '@/services/analyticsService'
import { getInitials } from '@/utils/helpers'

const mockStudents = [
  { id: '1', name: 'Emma Wilson', email: 'emma@edu.com', avgScore: 92, attendance: 98, trend: 'up', rank: 1 },
  { id: '2', name: 'James Chen', email: 'james@edu.com', avgScore: 88, attendance: 95, trend: 'up', rank: 2 },
  { id: '3', name: 'Sofia Martinez', email: 'sofia@edu.com', avgScore: 85, attendance: 90, trend: 'stable', rank: 3 },
  { id: '4', name: 'Liam Johnson', email: 'liam@edu.com', avgScore: 82, attendance: 88, trend: 'down', rank: 4 },
  { id: '5', name: 'Alex Thompson', email: 'alex@edu.com', avgScore: 78, attendance: 85, trend: 'up', rank: 5 },
  { id: '6', name: 'Olivia Brown', email: 'olivia@edu.com', avgScore: 75, attendance: 92, trend: 'stable', rank: 6 },
  { id: '7', name: 'Noah Davis', email: 'noah@edu.com', avgScore: 72, attendance: 80, trend: 'down', rank: 7 },
  { id: '8', name: 'Ava Taylor', email: 'ava@edu.com', avgScore: 70, attendance: 78, trend: 'up', rank: 8 },
]

export function StudentPerformance() {
  const [students] = useState(mockStudents)
  const [search, setSearch] = useState('')
  const [classPerformance, setClassPerformance] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await analyticsService.getPerformanceData()
      setClassPerformance(data)
    }
    fetchData()
  }, [])

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PageWrapper
      title="Student Performance"
      description="Track and analyze student performance metrics"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class Overview */}
        <Card className="lg:col-span-2">
          <h3 className="font-semibold text-neutral-900 mb-4">Class Performance Trend</h3>
          <PerformanceChart data={classPerformance} height={250} />
        </Card>

        {/* Quick Stats */}
        <Card>
          <h3 className="font-semibold text-neutral-900 mb-4">Class Statistics</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-green-50">
              <p className="text-sm text-green-600">Average Score</p>
              <p className="text-2xl font-bold text-green-700">78.5%</p>
            </div>
            <div className="p-4 rounded-lg bg-blue-50">
              <p className="text-sm text-blue-600">Average Attendance</p>
              <p className="text-2xl font-bold text-blue-700">89.2%</p>
            </div>
            <div className="p-4 rounded-lg bg-primary-50">
              <p className="text-sm text-primary-600">Total Students</p>
              <p className="text-2xl font-bold text-primary-700">{students.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Student List */}
      <Card className="mt-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h3 className="font-semibold text-neutral-900">All Students</h3>
          <div className="relative">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-full sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100">
                <th className="text-left py-3 px-4 text-sm font-medium text-neutral-500">Rank</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-neutral-500">Student</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-neutral-500">Avg Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-neutral-500">Attendance</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-neutral-500">Trend</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-neutral-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="border-b border-neutral-50 hover:bg-neutral-50"
                >
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full text-xs font-medium ${
                      student.rank <= 3 ? 'bg-primary-100 text-primary-700' : 'bg-neutral-100 text-neutral-600'
                    }`}>
                      {student.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                        <span className="text-xs font-medium text-primary-700">
                          {getInitials(student.name)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900 text-sm">{student.name}</p>
                        <p className="text-xs text-neutral-500">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-neutral-900">{student.avgScore}%</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-neutral-600">{student.attendance}%</span>
                  </td>
                  <td className="py-3 px-4">
                    {student.trend === 'up' && (
                      <span className="flex items-center gap-1 text-green-600 text-sm">
                        <HiOutlineTrendingUp className="h-4 w-4" /> Improving
                      </span>
                    )}
                    {student.trend === 'down' && (
                      <span className="flex items-center gap-1 text-red-600 text-sm">
                        <HiOutlineTrendingDown className="h-4 w-4" /> Declining
                      </span>
                    )}
                    {student.trend === 'stable' && (
                      <span className="text-neutral-500 text-sm">Stable</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link to={`/teacher/students/${student.id}`}>
                      <button className="p-2 rounded-lg text-neutral-400 hover:text-primary-600 hover:bg-primary-50">
                        <HiOutlineChevronRight className="h-5 w-5" />
                      </button>
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageWrapper>
  )
}

export default StudentPerformance
