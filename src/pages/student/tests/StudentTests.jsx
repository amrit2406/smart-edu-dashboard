import { useState } from 'react';
import { ClipboardList, Clock, Calendar, Play, CheckCircle, AlertTriangle, Lock, Trophy } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import Modal from '../../../components/common/Modal';
import PageWrapper from '../../../components/layout/PageWrapper';

const testsData = [
  {
    id: 1,
    title: 'Calculus Mid-Term Exam',
    subject: 'Mathematics',
    teacher: 'Dr. John Smith',
    date: '2024-03-20',
    time: '10:00 AM',
    duration: '2 hours',
    totalQuestions: 30,
    totalMarks: 100,
    status: 'upcoming',
  },
  {
    id: 2,
    title: 'Linear Algebra Quiz 3',
    subject: 'Linear Algebra',
    teacher: 'Prof. Sarah Johnson',
    date: '2024-03-13',
    time: '2:00 PM',
    duration: '45 min',
    totalQuestions: 15,
    totalMarks: 50,
    status: 'available',
  },
  {
    id: 3,
    title: 'Statistics Chapter Test',
    subject: 'Statistics',
    teacher: 'Dr. Michael Williams',
    date: '2024-03-10',
    time: '11:00 AM',
    duration: '1 hour',
    totalQuestions: 20,
    totalMarks: 60,
    status: 'completed',
    score: 52,
    percentage: 87,
    rank: 5,
    totalStudents: 45,
  },
  {
    id: 4,
    title: 'Differential Equations Quiz 2',
    subject: 'Mathematics',
    teacher: 'Dr. John Smith',
    date: '2024-03-05',
    time: '10:00 AM',
    duration: '30 min',
    totalQuestions: 10,
    totalMarks: 30,
    status: 'completed',
    score: 28,
    percentage: 93,
    rank: 2,
    totalStudents: 45,
  },
];

const StudentTests = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showStartModal, setShowStartModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);

  const upcomingTests = testsData.filter((t) => t.status === 'upcoming' || t.status === 'available');
  const completedTests = testsData.filter((t) => t.status === 'completed');

  const getStatusBadge = (status) => {
    const styles = {
      upcoming: 'bg-blue-100 text-blue-700',
      available: 'bg-green-100 text-green-700',
      completed: 'bg-gray-100 text-gray-700',
    };
    const labels = {
      upcoming: 'Upcoming',
      available: 'Available Now',
      completed: 'Completed',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const handleStartTest = (test) => {
    setSelectedTest(test);
    setShowStartModal(true);
  };

  const displayedTests = activeTab === 'upcoming' ? upcomingTests : completedTests;

  return (
    <PageWrapper
      title="Tests & Assessments"
      subtitle="Take tests and view your results"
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
          Upcoming ({upcomingTests.length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-6 py-3 font-medium rounded-lg transition-colors ${
            activeTab === 'completed'
              ? 'bg-primary text-white'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          Completed ({completedTests.length})
        </button>
      </div>

      {/* Tests List */}
      <div className="space-y-4">
        {displayedTests.map((test) => (
          <Card key={test.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${
                  test.status === 'available' ? 'bg-green-100' :
                  test.status === 'completed' ? 'bg-gray-100' :
                  'bg-primary/10'
                }`}>
                  {test.status === 'completed' ? (
                    <CheckCircle className="w-6 h-6 text-gray-600" />
                  ) : test.status === 'available' ? (
                    <Play className="w-6 h-6 text-green-600" />
                  ) : (
                    <ClipboardList className="w-6 h-6 text-primary" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusBadge(test.status)}
                    <span className="text-sm text-muted-foreground">{test.subject}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{test.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    By {test.teacher}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(test.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{test.time} ({test.duration})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ClipboardList className="w-4 h-4" />
                      <span>{test.totalQuestions} questions</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                {test.status === 'available' && (
                  <Button variant="primary" icon={Play} onClick={() => handleStartTest(test)}>
                    Start Test
                  </Button>
                )}
                {test.status === 'upcoming' && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Lock className="w-4 h-4" />
                    <span className="text-sm">Opens on {new Date(test.date).toLocaleDateString()}</span>
                  </div>
                )}
                {test.status === 'completed' && (
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-3xl font-bold text-primary">{test.score}</span>
                      <span className="text-muted-foreground">/ {test.totalMarks}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className={`font-medium ${
                        test.percentage >= 90 ? 'text-green-600' :
                        test.percentage >= 70 ? 'text-blue-600' :
                        test.percentage >= 50 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {test.percentage}%
                      </span>
                      <span className="text-muted-foreground">|</span>
                      <div className="flex items-center gap-1">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span>Rank #{test.rank} of {test.totalStudents}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="mt-2">
                      View Details
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {displayedTests.length === 0 && (
        <div className="text-center py-12">
          <ClipboardList className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No tests found</h3>
          <p className="text-muted-foreground">
            {activeTab === 'upcoming'
              ? 'You have no upcoming tests scheduled'
              : 'You have not completed any tests yet'}
          </p>
        </div>
      )}

      {/* Start Test Modal */}
      <Modal
        isOpen={showStartModal}
        onClose={() => setShowStartModal(false)}
        title="Start Test"
        size="lg"
      >
        {selectedTest && (
          <div className="space-y-6">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold text-lg">{selectedTest.title}</h3>
              <p className="text-muted-foreground">{selectedTest.subject}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-lg font-semibold">{selectedTest.duration}</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <p className="text-sm text-muted-foreground">Questions</p>
                <p className="text-lg font-semibold">{selectedTest.totalQuestions}</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <p className="text-sm text-muted-foreground">Total Marks</p>
                <p className="text-lg font-semibold">{selectedTest.totalMarks}</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <p className="text-sm text-muted-foreground">Passing Score</p>
                <p className="text-lg font-semibold">40%</p>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-700">
                  <p className="font-medium">Important Instructions:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Do not refresh or close the browser during the test</li>
                    <li>All questions are mandatory</li>
                    <li>You cannot go back to previous questions</li>
                    <li>The test will auto-submit when time runs out</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button variant="outline" onClick={() => setShowStartModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" icon={Play}>
                Begin Test
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </PageWrapper>
  );
};

export default StudentTests;
