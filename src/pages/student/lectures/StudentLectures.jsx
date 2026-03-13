import { useState } from 'react';
import { Play, Clock, Calendar, User, Video, Search, Filter } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import PageWrapper from '../../../components/layout/PageWrapper';

const upcomingLectures = [
  {
    id: 1,
    title: 'Advanced Calculus - Integration Techniques',
    teacher: 'Dr. John Smith',
    date: '2024-03-13',
    time: '10:00 AM',
    duration: '1 hour',
    status: 'live',
    subject: 'Mathematics',
  },
  {
    id: 2,
    title: 'Linear Algebra - Eigenvalues and Eigenvectors',
    teacher: 'Prof. Sarah Johnson',
    date: '2024-03-13',
    time: '2:00 PM',
    duration: '1.5 hours',
    status: 'upcoming',
    subject: 'Linear Algebra',
  },
  {
    id: 3,
    title: 'Statistics - Hypothesis Testing',
    teacher: 'Dr. Michael Williams',
    date: '2024-03-14',
    time: '11:00 AM',
    duration: '1 hour',
    status: 'upcoming',
    subject: 'Statistics',
  },
  {
    id: 4,
    title: 'Differential Equations - Laplace Transforms',
    teacher: 'Dr. John Smith',
    date: '2024-03-15',
    time: '10:00 AM',
    duration: '1 hour',
    status: 'upcoming',
    subject: 'Mathematics',
  },
];

const recordedLectures = [
  {
    id: 1,
    title: 'Introduction to Differential Equations',
    teacher: 'Dr. John Smith',
    date: '2024-03-10',
    duration: '45 min',
    views: 234,
    subject: 'Mathematics',
    thumbnail: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
  },
  {
    id: 2,
    title: 'Matrix Multiplication Deep Dive',
    teacher: 'Prof. Sarah Johnson',
    date: '2024-03-08',
    duration: '52 min',
    views: 189,
    subject: 'Linear Algebra',
    thumbnail: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
  },
  {
    id: 3,
    title: 'Probability Distributions Overview',
    teacher: 'Dr. Michael Williams',
    date: '2024-03-06',
    duration: '38 min',
    views: 312,
    subject: 'Statistics',
    thumbnail: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  },
  {
    id: 4,
    title: 'First-Order Linear Equations',
    teacher: 'Dr. John Smith',
    date: '2024-03-04',
    duration: '55 min',
    views: 156,
    subject: 'Mathematics',
    thumbnail: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
  },
];

const StudentLectures = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusBadge = (status) => {
    if (status === 'live') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          Live Now
        </span>
      );
    }
    return (
      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
        Upcoming
      </span>
    );
  };

  return (
    <PageWrapper
      title="Lectures"
      subtitle="Join live lectures and watch recorded sessions"
    >
      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-6 py-3 font-medium rounded-lg transition-colors ${
            activeTab === 'upcoming'
              ? 'bg-primary text-white'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          Upcoming Lectures
        </button>
        <button
          onClick={() => setActiveTab('recorded')}
          className={`px-6 py-3 font-medium rounded-lg transition-colors ${
            activeTab === 'recorded'
              ? 'bg-primary text-white'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          Recorded Lectures
        </button>
      </div>

      {/* Search */}
      <Card className="p-4 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search lectures..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>
      </Card>

      {/* Upcoming Lectures */}
      {activeTab === 'upcoming' && (
        <div className="space-y-4">
          {upcomingLectures.map((lecture) => (
            <Card key={lecture.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Video className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {getStatusBadge(lecture.status)}
                      <span className="text-sm text-muted-foreground">{lecture.subject}</span>
                    </div>
                    <h3 className="text-lg font-semibold">{lecture.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{lecture.teacher}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(lecture.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{lecture.time} ({lecture.duration})</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button
                  variant={lecture.status === 'live' ? 'primary' : 'outline'}
                  icon={Play}
                >
                  {lecture.status === 'live' ? 'Join Now' : 'Set Reminder'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Recorded Lectures */}
      {activeTab === 'recorded' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recordedLectures.map((lecture) => (
            <Card key={lecture.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
              <div
                className="h-40 flex items-center justify-center relative"
                style={{ background: lecture.thumbnail }}
              >
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
                  <div className="p-4 bg-white rounded-full">
                    <Play className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 px-2 py-1 text-xs font-medium bg-black/70 text-white rounded">
                  {lecture.duration}
                </span>
              </div>
              <div className="p-4">
                <span className="text-xs text-muted-foreground">{lecture.subject}</span>
                <h3 className="font-semibold mt-1 line-clamp-2">{lecture.title}</h3>
                <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
                  <span>{lecture.teacher}</span>
                  <span>{lecture.views} views</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </PageWrapper>
  );
};

export default StudentLectures;
