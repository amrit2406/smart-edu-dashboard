import { useState } from 'react';
import { MessageCircle, Plus, Search, Clock, CheckCircle, User, ChevronRight, Send, Paperclip } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import Modal from '../../../components/common/Modal';
import InputField from '../../../components/common/InputField';
import PageWrapper from '../../../components/layout/PageWrapper';

const doubtsData = [
  {
    id: 1,
    title: 'Confusion about integration by parts',
    subject: 'Mathematics',
    topic: 'Calculus',
    teacher: 'Dr. John Smith',
    status: 'answered',
    createdAt: '2024-03-12',
    question: 'I am having trouble understanding when to apply integration by parts vs substitution. Can you explain the criteria?',
    answer: 'Great question! Integration by parts is typically used when you have a product of two functions where one can be easily differentiated and the other easily integrated. The LIATE rule can help: Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential - choose u from left to right.',
  },
  {
    id: 2,
    title: 'Eigenvalue calculation steps',
    subject: 'Linear Algebra',
    topic: 'Matrices',
    teacher: 'Prof. Sarah Johnson',
    status: 'pending',
    createdAt: '2024-03-13',
    question: 'Can you walk me through the step-by-step process of finding eigenvalues for a 3x3 matrix?',
    answer: null,
  },
  {
    id: 3,
    title: 'Normal distribution vs t-distribution',
    subject: 'Statistics',
    topic: 'Distributions',
    teacher: 'Dr. Michael Williams',
    status: 'answered',
    createdAt: '2024-03-11',
    question: 'When should I use t-distribution instead of normal distribution for hypothesis testing?',
    answer: 'Use the t-distribution when: 1) Sample size is small (typically n < 30), 2) Population standard deviation is unknown and estimated from the sample. As sample size increases, t-distribution approaches normal distribution.',
  },
];

const subjects = ['Mathematics', 'Linear Algebra', 'Statistics', 'Physics'];

const StudentDoubts = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);
  const [selectedDoubt, setSelectedDoubt] = useState(null);
  const [newDoubt, setNewDoubt] = useState({
    subject: '',
    topic: '',
    title: '',
    question: '',
  });

  const filteredDoubts = doubtsData.filter((doubt) => {
    const matchesSearch = doubt.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || doubt.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const getStatusBadge = (status) => {
    if (status === 'answered') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
          <CheckCircle className="w-3 h-3" />
          Answered
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
        <Clock className="w-3 h-3" />
        Pending
      </span>
    );
  };

  return (
    <PageWrapper
      title="My Doubts"
      subtitle="Ask questions and get answers from your teachers"
      actions={
        <Button variant="primary" icon={Plus} onClick={() => setShowAskModal(true)}>
          Ask a Question
        </Button>
      }
    >
      {/* Tabs and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex gap-2">
          {['all', 'pending', 'answered'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-white'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search your doubts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Doubts List */}
      <div className="space-y-4">
        {filteredDoubts.map((doubt) => (
          <Card
            key={doubt.id}
            className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedDoubt(doubt)}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${
                  doubt.status === 'answered' ? 'bg-green-100' : 'bg-yellow-100'
                }`}>
                  <MessageCircle className={`w-6 h-6 ${
                    doubt.status === 'answered' ? 'text-green-600' : 'text-yellow-600'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusBadge(doubt.status)}
                    <span className="text-sm text-muted-foreground">{doubt.subject} - {doubt.topic}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{doubt.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{doubt.question}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{doubt.teacher}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(doubt.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            </div>
          </Card>
        ))}
      </div>

      {filteredDoubts.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No doubts found</h3>
          <p className="text-muted-foreground mb-4">
            {activeTab === 'pending'
              ? 'You have no pending questions'
              : 'Start by asking your first question'}
          </p>
          <Button variant="primary" icon={Plus} onClick={() => setShowAskModal(true)}>
            Ask a Question
          </Button>
        </div>
      )}

      {/* Ask Question Modal */}
      <Modal
        isOpen={showAskModal}
        onClose={() => setShowAskModal(false)}
        title="Ask a Question"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <select
                value={newDoubt.subject}
                onChange={(e) => setNewDoubt({ ...newDoubt, subject: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select subject</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            <InputField
              label="Topic"
              value={newDoubt.topic}
              onChange={(e) => setNewDoubt({ ...newDoubt, topic: e.target.value })}
              placeholder="e.g., Integration, Matrices"
            />
          </div>
          <InputField
            label="Title"
            value={newDoubt.title}
            onChange={(e) => setNewDoubt({ ...newDoubt, title: e.target.value })}
            placeholder="Brief summary of your question"
          />
          <div>
            <label className="block text-sm font-medium mb-2">Your Question</label>
            <textarea
              value={newDoubt.question}
              onChange={(e) => setNewDoubt({ ...newDoubt, question: e.target.value })}
              rows={5}
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Describe your doubt in detail..."
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" icon={Paperclip}>
              Attach File
            </Button>
            <span className="text-sm text-muted-foreground">Max 5MB (images, PDF)</span>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setShowAskModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" icon={Send}>
              Submit Question
            </Button>
          </div>
        </div>
      </Modal>

      {/* View Doubt Modal */}
      <Modal
        isOpen={!!selectedDoubt}
        onClose={() => setSelectedDoubt(null)}
        title="Question Details"
        size="lg"
      >
        {selectedDoubt && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {getStatusBadge(selectedDoubt.status)}
                <span className="text-sm text-muted-foreground">
                  {selectedDoubt.subject} - {selectedDoubt.topic}
                </span>
              </div>
              <h3 className="text-xl font-semibold">{selectedDoubt.title}</h3>
            </div>

            <div className="p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Your Question:</p>
              <p>{selectedDoubt.question}</p>
            </div>

            {selectedDoubt.answer ? (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-700">{selectedDoubt.teacher}</span>
                </div>
                <p className="text-green-800">{selectedDoubt.answer}</p>
              </div>
            ) : (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-yellow-700">Waiting for teacher's response...</p>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button variant="outline" onClick={() => setSelectedDoubt(null)}>
                Close
              </Button>
              {selectedDoubt.answer && (
                <Button variant="primary">
                  Mark as Resolved
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </PageWrapper>
  );
};

export default StudentDoubts;
