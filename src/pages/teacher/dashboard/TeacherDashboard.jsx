import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineUsers,
  HiOutlineVideoCamera,
  HiOutlineClipboardList,
  HiOutlineAcademicCap,
  HiOutlineArrowRight,
  HiOutlineClock,
} from 'react-icons/hi'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { PerformanceChart } from '@/components/charts/PerformanceChart'
import { analyticsService } from '@/services/analyticsService'
import { lectureService } from '@/services/lectureService'
import { formatDateTime, formatDuration } from '@/utils/formatters'

const StatCard = ({ icon: Icon, label, value, change, color }) => (
  <Card hover>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-neutral-500">{label}</p>
        <p className="text-2xl font-bold text-neutral-900 mt-1">{value}</p>
        {change && (
          <p className={`text-xs mt-2 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? '+' : ''}{change}% from last month
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  </Card>
)

export function TeacherDashboard() {
  const [stats, setStats] = useState(null)
  const [performanceData, setPerformanceData] = useState([])
  const [upcomingLectures, setUpcomingLectures] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, perfData, lecturesData] = await Promise.all([
          analyticsService.getTeacherStats(),
          analyticsService.getPerformanceData(),
          lectureService.getUpcomingLectures(),
        ])
        setStats(statsData)
        setPerformanceData(perfData)
        setUpcomingLectures(lecturesData)
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <PageWrapper title="Dashboard">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 rounded-xl bg-neutral-100 animate-pulse" />
          ))}
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper
      title="Dashboard"
      description="Welcome back! Here's an overview of your teaching activities."
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={HiOutlineUsers}
          label="Total Students"
          value={stats?.totalStudents || 0}
          change={5}
          color="bg-blue-100 text-blue-600"
        />
        <StatCard
          icon={HiOutlineVideoCamera}
          label="Upcoming Lectures"
          value={stats?.upcomingLectures || 0}
          color="bg-primary-100 text-primary-600"
        />
        <StatCard
          icon={HiOutlineClipboardList}
          label="Pending Grading"
          value={stats?.pendingGrading || 0}
          color="bg-amber-100 text-amber-600"
        />
        <StatCard
          icon={HiOutlineAcademicCap}
          label="Avg. Performance"
          value={`${stats?.averagePerformance || 0}%`}
          change={3}
          color="bg-green-100 text-green-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Class Performance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <PerformanceChart data={performanceData} height={280} />
          </CardContent>
        </Card>

        {/* Upcoming Lectures */}
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Upcoming Lectures</CardTitle>
            <Link
              to="/teacher/lectures"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              View all <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingLectures.length === 0 ? (
                <p className="text-sm text-neutral-500 text-center py-4">
                  No upcoming lectures
                </p>
              ) : (
                upcomingLectures.slice(0, 3).map((lecture) => (
                  <motion.div
                    key={lecture.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 rounded-lg bg-neutral-50 hover:bg-neutral-100 transition-colors"
                  >
                    <h4 className="font-medium text-neutral-900 text-sm">
                      {lecture.title}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-1">{lecture.topic}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-neutral-400 flex items-center gap-1">
                        <HiOutlineClock className="h-3 w-3" />
                        {formatDateTime(lecture.scheduledAt)}
                      </span>
                      <span className="text-xs text-neutral-400">
                        {formatDuration(lecture.duration)}
                      </span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Schedule Lecture', path: '/teacher/lectures', icon: HiOutlineVideoCamera, color: 'bg-primary-500' },
            { label: 'Create Assignment', path: '/teacher/assignments/create', icon: HiOutlineClipboardList, color: 'bg-blue-500' },
            { label: 'Create Test', path: '/teacher/assessments/create', icon: HiOutlineAcademicCap, color: 'bg-green-500' },
            { label: 'View Students', path: '/teacher/students', icon: HiOutlineUsers, color: 'bg-purple-500' },
          ].map((action) => (
            <Link key={action.path} to={action.path}>
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 rounded-xl bg-white border border-neutral-200 hover:border-neutral-300 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className={`h-10 w-10 rounded-lg ${action.color} flex items-center justify-center mb-3`}>
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <p className="font-medium text-neutral-900 text-sm">{action.label}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}

export default TeacherDashboard
