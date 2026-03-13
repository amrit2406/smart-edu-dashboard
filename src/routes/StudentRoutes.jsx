import { Route } from 'react-router-dom'
import StudentDashboard from '@/pages/student/dashboard/StudentDashboard'
import StudentLectures from '@/pages/student/lectures/StudentLectures'
import BrowseTopics from '@/pages/student/topics/BrowseTopics'
import TopicDetail from '@/pages/student/topics/TopicDetail'
import StudentAssignments from '@/pages/student/assignments/StudentAssignments'
import StudentTests from '@/pages/student/tests/StudentTests'
import StudentDoubts from '@/pages/student/doubts/StudentDoubts'
import StudentPerformance from '@/pages/student/performance/StudentPerformance'
import StudentSettings from '@/pages/student/settings/StudentSettings'

export function StudentRoutes() {
  return (
    <>
      <Route index element={<StudentDashboard />} />
      <Route path="topics" element={<BrowseTopics />} />
      <Route path="topics/:id" element={<TopicDetail />} />
      <Route path="lectures" element={<StudentLectures />} />
      <Route path="assignments" element={<StudentAssignments />} />
      <Route path="tests" element={<StudentTests />} />
      <Route path="doubts" element={<StudentDoubts />} />
      <Route path="performance" element={<StudentPerformance />} />
      <Route path="settings" element={<StudentSettings />} />
    </>
  )
}

export default StudentRoutes
