import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BookOpen, Clock, Award, TrendingUp, Play, FileText, Calendar, ChevronRight } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import PageWrapper from '../../../components/layout/PageWrapper';

const performanceData = [
  { week: 'W1', score: 72 },
  { week: 'W2', score: 78 },
  { week: 'W3', score: 75 },
  { week: 'W4', score: 82 },
  { week: 'W5', score: 80 },
  { week: 'W6', score: 85 },
  { week: 'W7', score: 88 },
  { week: 'W8', score: 86 },
];

const upcomingLectures = [
  { id: 1, title: 'Advanced Calculus - Integration', time: '10:00 AM', date: 'Today', teacher: 'Dr. Smith' },
  { id: 2, title: 'Linear Algebra - Matrices', time: '2:00 PM', date: 'Today', teacher: 'Prof. Johnson' },
  { id: 3, title: 'Statistics - Probability', time: '11:00 AM', date: 'Tomorrow', teacher: 'Dr. Williams' },
];

const pendingAssignments = [
  { id: 1, title: 'Calculus Problem Set 5', subject: 'Mathematics', dueDate: '2024-03-15', progress: 60 },
  { id: 2, title: 'Linear Algebra Exercise', subject: 'Mathematics', dueDate: '2024-03-16', progress: 30 },
  { id: 3, title: 'Statistics Quiz Prep', subject: 'Statistics', dueDate: '2024-03-18', progress: 0 },
];

const recentTopics = [
  { id: 1, title: 'Differential Equations', progress: 75, lessons: 12 },
  { id: 2, title: 'Matrix Operations', progress: 90, lessons: 8 },
  { id: 3, title: 'Probability Theory', progress: 45, lessons: 15 },
];

const StudentDashboard = () => {
  const [greeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  });

  const stats = [
    { label: 'Courses Enrolled', value: '6', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Hours Learned', value: '124', icon: Clock, color: 'bg-green-500' },
    { label: 'Achievements', value: '15', icon: Award, color: 'bg-primary' },
    { label: 'Current Rank', value: '#12', icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <PageWrapper
      title={`${greeting}, Alex!`}
      subtitle="Here's your learning progress overview"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Performance Chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Your Performance</h3>
            <select className="px-3 py-1 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Last 8 Weeks</option>
              <option>Last 4 Weeks</option>
              <option>This Month</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" />
              <YAxis domain={[0, 100]} stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#F97316"
                strokeWidth={3}
                dot={{ fill: '#F97316', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Upcoming Lectures */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upcoming Lectures</h3>
            <Link to="/student/lectures" className="text-primary text-sm hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingLectures.map((lecture) => (
              <div key={lecture.id} className="p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-sm">{lecture.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{lecture.teacher}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="p-2">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>{lecture.date}</span>
                  <Clock className="w-3 h-3 ml-2" />
                  <span>{lecture.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Assignments */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Pending Assignments</h3>
            <Link to="/student/assignments" className="text-primary text-sm hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {pendingAssignments.map((assignment) => (
              <div key={assignment.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{assignment.title}</p>
                      <p className="text-xs text-muted-foreground">{assignment.subject}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-muted-foreground">
                    Due: {new Date(assignment.dueDate).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${assignment.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium">{assignment.progress}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Topics */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Continue Learning</h3>
            <Link to="/student/topics" className="text-primary text-sm hover:underline">
              Browse Topics
            </Link>
          </div>
          <div className="space-y-4">
            {recentTopics.map((topic) => (
              <div key={topic.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{topic.title}</p>
                      <p className="text-xs text-muted-foreground">{topic.lessons} lessons</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Continue
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium">{topic.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default StudentDashboard;
