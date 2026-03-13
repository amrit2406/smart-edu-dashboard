import { useState } from 'react';
import { FileText, Clock, CheckCircle, AlertCircle, Upload, Search, Filter, ChevronRight } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import Modal from '../../../components/common/Modal';
import PageWrapper from '../../../components/layout/PageWrapper';

const assignmentsData = [
  {
    id: 1,
    title: 'Calculus Problem Set 5',
    subject: 'Mathematics',
    teacher: 'Dr. John Smith',
    dueDate: '2024-03-15',
    status: 'in-progress',
    progress: 60,
    totalQuestions: 10,
    completedQuestions: 6,
    maxScore: 100,
  },
  {
    id: 2,
    title: 'Linear Algebra Exercise - Matrices',
    subject: 'Linear Algebra',
    teacher: 'Prof. Sarah Johnson',
    dueDate: '2024-03-16',
    status: 'in-progress',
    progress: 30,
    totalQuestions: 8,
    completedQuestions: 2,
    maxScore: 80,
  },
  {
    id: 3,
    title: 'Statistics Quiz Preparation',
    subject: 'Statistics',
    teacher: 'Dr. Michael Williams',
    dueDate: '2024-03-18',
    status: 'not-started',
    progress: 0,
    totalQuestions: 15,
    completedQuestions: 0,
    maxScore: 100,
  },
  {
    id: 4,
    title: 'Differential Equations Homework',
    subject: 'Mathematics',
    teacher: 'Dr. John Smith',
    dueDate: '2024-03-12',
    status: 'submitted',
    progress: 100,
    totalQuestions: 10,
    completedQuestions: 10,
    maxScore: 100,
    score: 92,
  },
  {
    id: 5,
    title: 'Probability Theory Assignment',
    subject: 'Statistics',
    teacher: 'Dr. Michael Williams',
    dueDate: '2024-03-10',
    status: 'graded',
    progress: 100,
    totalQuestions: 12,
    completedQuestions: 12,
    maxScore: 100,
    score: 88,
  },
];

const StudentAssignments = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const pendingAssignments = assignmentsData.filter(
    (a) => a.status === 'in-progress' || a.status === 'not-started'
  );
  const completedAssignments = assignmentsData.filter(
    (a) => a.status === 'submitted' || a.status === 'graded'
  );

  const getStatusBadge = (status) => {
    const styles = {
      'not-started': 'bg-gray-100 text-gray-700',
      'in-progress': 'bg-blue-100 text-blue-700',
      submitted: 'bg-yellow-100 text-yellow-700',
      graded: 'bg-green-100 text-green-700',
    };
    const labels = {
      'not-started': 'Not Started',
      'in-progress': 'In Progress',
      submitted: 'Submitted',
      graded: 'Graded',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Overdue';
    if (diff === 0) return 'Due Today';
    if (diff === 1) return 'Due Tomorrow';
    return `${diff} days left`;
  };

  const handleOpenSubmit = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmitModal(true);
  };

  const displayedAssignments = activeTab === 'pending' ? pendingAssignments : completedAssignments;

  return (
    <PageWrapper
      title="My Assignments"
      subtitle="Track and submit your assignments"
    >
      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-6 py-3 font-medium rounded-lg transition-colors ${
            activeTab === 'pending'
              ? 'bg-primary text-white'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          Pending ({pendingAssignments.length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-6 py-3 font-medium rounded-lg transition-colors ${
            activeTab === 'completed'
              ? 'bg-primary text-white'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          Completed ({completedAssignments.length})
        </button>
      </div>

      {/* Search */}
      <Card className="p-4 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search assignments..."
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

      {/* Assignments List */}
      <div className="space-y-4">
        {displayedAssignments.map((assignment) => (
          <Card key={assignment.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${
                  assignment.status === 'graded' ? 'bg-green-100' :
                  assignment.status === 'submitted' ? 'bg-yellow-100' :
                  'bg-primary/10'
                }`}>
                  {assignment.status === 'graded' ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : assignment.status === 'submitted' ? (
                    <Clock className="w-6 h-6 text-yellow-600" />
                  ) : (
                    <FileText className="w-6 h-6 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusBadge(assignment.status)}
                    <span className="text-sm text-muted-foreground">{assignment.subject}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{assignment.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Assigned by {assignment.teacher}
                  </p>
                  
                  {/* Progress bar for pending */}
                  {(assignment.status === 'in-progress' || assignment.status === 'not-started') && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">
                          {assignment.completedQuestions}/{assignment.totalQuestions} questions
                        </span>
                        <span className="font-medium">{assignment.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${assignment.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Score for graded */}
                  {assignment.status === 'graded' && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-2xl font-bold text-green-600">{assignment.score}</span>
                      <span className="text-muted-foreground">/ {assignment.maxScore}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                {(assignment.status === 'in-progress' || assignment.status === 'not-started') && (
                  <>
                    <span className={`text-sm font-medium ${
                      getDaysRemaining(assignment.dueDate) === 'Overdue' ? 'text-red-500' :
                      getDaysRemaining(assignment.dueDate) === 'Due Today' ? 'text-orange-500' :
                      'text-muted-foreground'
                    }`}>
                      {getDaysRemaining(assignment.dueDate)}
                    </span>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Continue
                      </Button>
                      {assignment.progress === 100 && (
                        <Button
                          variant="primary"
                          size="sm"
                          icon={Upload}
                          onClick={() => handleOpenSubmit(assignment)}
                        >
                          Submit
                        </Button>
                      )}
                    </div>
                  </>
                )}
                {assignment.status === 'submitted' && (
                  <span className="text-sm text-muted-foreground">
                    Awaiting grade
                  </span>
                )}
                {assignment.status === 'graded' && (
                  <Button variant="outline" size="sm" icon={ChevronRight}>
                    View Feedback
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {displayedAssignments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No assignments found</h3>
          <p className="text-muted-foreground">
            {activeTab === 'pending'
              ? 'You have no pending assignments'
              : 'You have no completed assignments yet'}
          </p>
        </div>
      )}

      {/* Submit Modal */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        title="Submit Assignment"
      >
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Are you sure you want to submit <strong>{selectedAssignment?.title}</strong>?
          </p>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-700">
                Once submitted, you cannot make changes to your answers. Make sure you have reviewed all your responses.
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setShowSubmitModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setShowSubmitModal(false)}>
              Confirm Submission
            </Button>
          </div>
        </div>
      </Modal>
    </PageWrapper>
  );
};

export default StudentAssignments;
