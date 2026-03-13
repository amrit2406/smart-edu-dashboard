import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Users, BookOpen, Award, Download, Filter, Calendar } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import PageWrapper from '../../../components/layout/PageWrapper';

const performanceData = [
  { month: 'Jan', average: 72, attendance: 85 },
  { month: 'Feb', average: 75, attendance: 88 },
  { month: 'Mar', average: 78, attendance: 82 },
  { month: 'Apr', average: 74, attendance: 90 },
  { month: 'May', average: 82, attendance: 87 },
  { month: 'Jun', average: 85, attendance: 92 },
];

const topicPerformance = [
  { name: 'Algebra', score: 85, color: '#F97316' },
  { name: 'Geometry', score: 72, color: '#3B82F6' },
  { name: 'Calculus', score: 68, color: '#10B981' },
  { name: 'Statistics', score: 78, color: '#8B5CF6' },
  { name: 'Trigonometry', score: 75, color: '#EC4899' },
];

const gradeDistribution = [
  { name: 'A (90-100)', value: 25, color: '#10B981' },
  { name: 'B (80-89)', value: 35, color: '#3B82F6' },
  { name: 'C (70-79)', value: 25, color: '#F97316' },
  { name: 'D (60-69)', value: 10, color: '#EAB308' },
  { name: 'F (Below 60)', value: 5, color: '#EF4444' },
];

const TeacherAnalytics = () => {
  const [dateRange, setDateRange] = useState('semester');

  const stats = [
    { label: 'Total Students', value: '156', change: '+12%', icon: Users, color: 'bg-blue-500' },
    { label: 'Avg Performance', value: '78.5%', change: '+5.2%', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Topics Covered', value: '24', change: '+3', icon: BookOpen, color: 'bg-primary' },
    { label: 'Top Performers', value: '32', change: '+8', icon: Award, color: 'bg-purple-500' },
  ];

  return (
    <PageWrapper
      title="Analytics Dashboard"
      subtitle="Track student performance and learning outcomes"
      actions={
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="semester">This Semester</option>
            <option value="year">This Year</option>
          </select>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
          <Button variant="primary" icon={Download}>
            Export Report
          </Button>
        </div>
      }
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change} from last period</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Performance & Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="average"
                stroke="#F97316"
                strokeWidth={3}
                dot={{ fill: '#F97316', strokeWidth: 2 }}
                name="Avg Score"
              />
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2 }}
                name="Attendance %"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Performance by Topic</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topicPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" domain={[0, 100]} stroke="#6B7280" />
              <YAxis dataKey="name" type="category" stroke="#6B7280" width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                {topicPerformance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-800">Highest Performing Topic</h4>
              <p className="text-green-700 mt-1">Algebra - 85% average score</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <h4 className="font-medium text-orange-800">Needs Attention</h4>
              <p className="text-orange-700 mt-1">Calculus - 68% average score (12 students struggling)</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-800">Recent Improvement</h4>
              <p className="text-blue-700 mt-1">Class attendance increased by 7% this month</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-800">Assignment Completion</h4>
              <p className="text-purple-700 mt-1">92% of students submitted last week's assignment</p>
            </div>
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default TeacherAnalytics;
