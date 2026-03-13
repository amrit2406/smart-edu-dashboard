import { useState } from 'react';
import { FileText, Download, Calendar, Filter, Eye, Trash2, Plus } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import Modal from '../../../components/common/Modal';
import PageWrapper from '../../../components/layout/PageWrapper';

const reportsData = [
  {
    id: 1,
    name: 'Monthly Performance Report - February',
    type: 'Performance',
    generatedAt: '2024-02-28',
    students: 156,
    status: 'ready',
  },
  {
    id: 2,
    name: 'Assignment Completion Analysis',
    type: 'Assignment',
    generatedAt: '2024-02-25',
    students: 156,
    status: 'ready',
  },
  {
    id: 3,
    name: 'Attendance Report - Week 8',
    type: 'Attendance',
    generatedAt: '2024-02-24',
    students: 156,
    status: 'ready',
  },
  {
    id: 4,
    name: 'Test Results Summary - Algebra',
    type: 'Assessment',
    generatedAt: '2024-02-20',
    students: 142,
    status: 'ready',
  },
  {
    id: 5,
    name: 'Student Progress Tracking Q1',
    type: 'Progress',
    generatedAt: '2024-02-15',
    students: 156,
    status: 'processing',
  },
];

const reportTypes = [
  { value: 'performance', label: 'Performance Report', description: 'Overall student performance analysis' },
  { value: 'attendance', label: 'Attendance Report', description: 'Student attendance tracking' },
  { value: 'assignment', label: 'Assignment Report', description: 'Assignment completion and grades' },
  { value: 'assessment', label: 'Assessment Report', description: 'Test and quiz results summary' },
  { value: 'progress', label: 'Progress Report', description: 'Individual student progress tracking' },
];

const TeacherReports = () => {
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [filterType, setFilterType] = useState('all');

  const filteredReports = filterType === 'all' 
    ? reportsData 
    : reportsData.filter(r => r.type.toLowerCase() === filterType);

  const getStatusBadge = (status) => {
    if (status === 'ready') {
      return <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">Ready</span>;
    }
    return <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">Processing</span>;
  };

  const getTypeBadge = (type) => {
    const colors = {
      Performance: 'bg-blue-100 text-blue-700',
      Assignment: 'bg-purple-100 text-purple-700',
      Attendance: 'bg-green-100 text-green-700',
      Assessment: 'bg-orange-100 text-orange-700',
      Progress: 'bg-pink-100 text-pink-700',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[type] || 'bg-gray-100 text-gray-700'}`}>
        {type}
      </span>
    );
  };

  return (
    <PageWrapper
      title="Reports"
      subtitle="Generate and manage student reports"
      actions={
        <Button variant="primary" icon={Plus} onClick={() => setShowGenerateModal(true)}>
          Generate Report
        </Button>
      }
    >
      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm font-medium">Filter by type:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'performance', 'assignment', 'attendance', 'assessment', 'progress'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  filterType === type
                    ? 'bg-primary text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Reports List */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Report Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Generated</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Students</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{getTypeBadge(report.type)}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {new Date(report.generatedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{report.students}</td>
                  <td className="px-6 py-4">{getStatusBadge(report.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm" icon={Eye} disabled={report.status !== 'ready'}>
                        View
                      </Button>
                      <Button variant="ghost" size="sm" icon={Download} disabled={report.status !== 'ready'}>
                        Download
                      </Button>
                      <Button variant="ghost" size="sm" icon={Trash2} className="text-red-500 hover:text-red-600">
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Generate Report Modal */}
      <Modal
        isOpen={showGenerateModal}
        onClose={() => setShowGenerateModal(false)}
        title="Generate New Report"
        size="lg"
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Report Type</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reportTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  className={`p-4 text-left rounded-lg border-2 transition-colors ${
                    selectedType === type.value
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <p className="font-medium">{type.label}</p>
                  <p className="text-sm text-muted-foreground mt-1">{type.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Start Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">End Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setShowGenerateModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={!selectedType}>
              Generate Report
            </Button>
          </div>
        </div>
      </Modal>
    </PageWrapper>
  );
};

export default TeacherReports;
