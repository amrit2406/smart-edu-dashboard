import { Route } from 'react-router-dom'
import TeacherDashboard from '@/pages/teacher/dashboard/TeacherDashboard'
import ManageTopics from '@/pages/teacher/topics/ManageTopics'
import CreateTopic from '@/pages/teacher/topics/CreateTopic'
import ScheduleLecture from '@/pages/teacher/lectures/ScheduleLecture'
import LiveLecture from '@/pages/teacher/lectures/LiveLecture'
import RecordedLectures from '@/pages/teacher/lectures/RecordedLectures'
import CreateAssignment from '@/pages/teacher/assignments/CreateAssignment'
import ManageAssignments from '@/pages/teacher/assignments/ManageAssignments'
import CreateTest from '@/pages/teacher/assessments/CreateTest'
import ManageTests from '@/pages/teacher/assessments/ManageTests'
import StudentPerformance from '@/pages/teacher/students/StudentPerformance'
import StudentDetails from '@/pages/teacher/students/StudentDetails'
import DoubtsFeedback from '@/pages/teacher/feedback/DoubtsFeedback'
import TeacherAnalytics from '@/pages/teacher/analytics/TeacherAnalytics'
import TeacherReports from '@/pages/teacher/reports/TeacherReports'
import TeacherSettings from '@/pages/teacher/settings/TeacherSettings'

export function TeacherRoutes() {
  return (
    <>
      <Route index element={<TeacherDashboard />} />
      <Route path="topics" element={<ManageTopics />} />
      <Route path="topics/create" element={<CreateTopic />} />
      <Route path="lectures" element={<ScheduleLecture />} />
      <Route path="lectures/live" element={<LiveLecture />} />
      <Route path="lectures/recorded" element={<RecordedLectures />} />
      <Route path="assignments" element={<ManageAssignments />} />
      <Route path="assignments/create" element={<CreateAssignment />} />
      <Route path="assessments" element={<ManageTests />} />
      <Route path="assessments/create" element={<CreateTest />} />
      <Route path="students" element={<StudentPerformance />} />
      <Route path="students/:id" element={<StudentDetails />} />
      <Route path="feedback" element={<DoubtsFeedback />} />
      <Route path="analytics" element={<TeacherAnalytics />} />
      <Route path="reports" element={<TeacherReports />} />
      <Route path="settings" element={<TeacherSettings />} />
    </>
  )
}

export default TeacherRoutes
