import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Trophy, Target, Award, Calendar, Download } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import PageWrapper from '../../../components/layout/PageWrapper';

const performanceData = [
  { month: 'Jan', score: 72, average: 68 },
  { month: 'Feb', score: 78, average: 70 },
  { month: 'Mar', score: 75, average: 72 },
  { month: 'Apr', score: 82, average: 73 },
  { month: 'May', score: 80, average: 75 },
  { month: 'Jun', score: 88, average: 76 },
];

const subjectPerformance = [
  { subject: 'Calculus', score: 85, fullMark: 100 },
  { subject: 'Linear Algebra', score: 78, fullMark: 100 },
  { subject: 'Statistics', score: 72, fullMark: 100 },
  { subject: 'Geometry', score: 90, fullMark: 100 },
  { subject: 'Trigonometry', score: 82, fullMark: 100 },
];

const recentTests = [
  { id: 1, name: 'Calculus Mid-Term', score: 88, total: 100, date: '2024-03-10', trend: 'up' },
  { id: 2, name: 'Linear Algebra Quiz', score: 45, total: 50, date: '2024-03-08', trend: 'up' },
  { id: 3, name: 'Statistics Test', score: 72, total: 100, date: '2024-03-05', trend: 'down' },
  { id: 4, name: 'Geometry Assessment', score: 38, total: 40, date: '2024-03-02', trend: 'up' },
];

const achievements = [
  { id: 1, title: 'Perfect Score', description: 'Scored 100% on a test', icon: Trophy, earned: true, date: '2024-02-15' },
  { id: 2, title: 'Consistent Learner', description: 'Completed lessons for 7 days straight', icon: Target, earned: true, date: '2024-02-20' },
  { id: 3, title: 'Top 10 Rank', description: 'Ranked in top 10 of the class', icon: Award, earned: true, date: '2024-03-01' },
  { id: 4, title: 'Math Master', description: 'Score 90%+ in 5 math tests', icon: Award, earned: false, progress: 3, total: 5 },
];

const StudentPerformance = () => {
  const [timeRange, setTimeRange] = useState('semester');

  const stats = [
    { label: 'Overall Score', value: '82%', change: '+5%', trend: 'up', color: 'text-green-600' },
    { label: 'Class Rank', value: '#12', change: '+3', trend: 'up', color: 'text-green-600' },
    { label: 'Tests Taken', value: '24', change: '+4', trend: 'up', color: 'text-green-600' },
    { label: 'Attendance', value: '95%', change: '-2%', trend: 'down', color: 'text-red-600' },
  ];

  return (
    <PageWrapper
      title="My Performance"
      subtitle="Track your academic progress and achievements"
      actions={
        <Button variant="outline" icon={Download}>
          Download Report
        </Button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-3xl font-bold">{stat.value}</span>
              <div className={`flex items-center gap-1 ${stat.color}`}>
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">{stat.change}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Score Trend</h3>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-1 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="month">This Month</option>
              <option value="semester">This Semester</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis domain={[0, 100]} stroke="#6B7280" />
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
                dataKey="score"
                stroke="#F97316"
                strokeWidth={3}
                dot={{ fill: '#F97316', strokeWidth: 2 }}
                name="Your Score"
              />
              <Line
                type="monotone"
                dataKey="average"
                stroke="#94A3B8"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Class Average"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Subject Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={subjectPerformance}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="subject" stroke="#6B7280" />
              <PolarRadiusAxis domain={[0, 100]} stroke="#6B7280" />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#F97316"
                fill="#F97316"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Tests and Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Tests</h3>
          <div className="space-y-4">
            {recentTests.map((test) => (
              <div key={test.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium">{test.name}</p>
                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(test.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">{test.score}</span>
                    <span className="text-muted-foreground">/ {test.total}</span>
                    {test.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                  <span className={`text-sm font-medium ${
                    (test.score / test.total) >= 0.8 ? 'text-green-600' :
                    (test.score / test.total) >= 0.6 ? 'text-blue-600' :
                    'text-red-600'
                  }`}>
                    {Math.round((test.score / test.total) * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            View All Tests
          </Button>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Achievements</h3>
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`flex items-center gap-4 p-4 rounded-lg ${
                  achievement.earned ? 'bg-primary/10' : 'bg-muted/30'
                }`}
              >
                <div className={`p-3 rounded-xl ${
                  achievement.earned ? 'bg-primary' : 'bg-muted'
                }`}>
                  <achievement.icon className={`w-6 h-6 ${
                    achievement.earned ? 'text-white' : 'text-muted-foreground'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${!achievement.earned && 'text-muted-foreground'}`}>
                    {achievement.title}
                  </p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  {achievement.earned ? (
                    <p className="text-xs text-primary mt-1">
                      Earned on {new Date(achievement.date).toLocaleDateString()}
                    </p>
                  ) : (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span>{achievement.progress}/{achievement.total}</span>
                      </div>
                      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default StudentPerformance;
