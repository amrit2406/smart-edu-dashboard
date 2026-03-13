import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineChatAlt2, HiOutlineCheckCircle, HiOutlineClock } from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { TextArea } from '@/components/common/InputField'
import { Modal, ModalFooter } from '@/components/common/Modal'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { formatRelativeTime, formatDate } from '@/utils/formatters'
import { getInitials } from '@/utils/helpers'

const mockDoubts = [
  {
    id: '1',
    student: { name: 'Emma Wilson', email: 'emma@edu.com' },
    topic: 'Data Structures',
    question: 'Can you explain the difference between a stack and a queue? I am confused about when to use each one.',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    resolved: false,
    response: null,
  },
  {
    id: '2',
    student: { name: 'James Chen', email: 'james@edu.com' },
    topic: 'Algorithms',
    question: 'How do I calculate the time complexity of a recursive function with multiple recursive calls?',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    resolved: false,
    response: null,
  },
  {
    id: '3',
    student: { name: 'Sofia Martinez', email: 'sofia@edu.com' },
    topic: 'Database',
    question: 'What is the purpose of normalization in database design?',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    resolved: true,
    response: 'Normalization is used to organize data efficiently and reduce redundancy...',
  },
]

export function DoubtsFeedback() {
  const [doubts, setDoubts] = useState(mockDoubts)
  const [filter, setFilter] = useState('all')
  const [responseModal, setResponseModal] = useState({ open: false, doubt: null })
  const [response, setResponse] = useState('')

  const filteredDoubts = doubts.filter((d) => {
    if (filter === 'pending') return !d.resolved
    if (filter === 'resolved') return d.resolved
    return true
  })

  const handleRespond = () => {
    if (responseModal.doubt && response.trim()) {
      setDoubts(
        doubts.map((d) =>
          d.id === responseModal.doubt.id
            ? { ...d, resolved: true, response }
            : d
        )
      )
      setResponseModal({ open: false, doubt: null })
      setResponse('')
    }
  }

  const pendingCount = doubts.filter((d) => !d.resolved).length

  return (
    <PageWrapper
      title="Doubts & Feedback"
      description="Respond to student queries and provide feedback"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">Total Doubts</p>
              <p className="text-2xl font-bold text-neutral-900">{doubts.length}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-100">
              <HiOutlineChatAlt2 className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">Pending</p>
              <p className="text-2xl font-bold text-amber-600">{pendingCount}</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-100">
              <HiOutlineClock className="h-6 w-6 text-amber-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">Resolved</p>
              <p className="text-2xl font-bold text-green-600">{doubts.length - pendingCount}</p>
            </div>
            <div className="p-3 rounded-xl bg-green-100">
              <HiOutlineCheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-6 p-1 bg-neutral-100 rounded-lg w-fit">
        {['all', 'pending', 'resolved'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
              filter === f ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Doubts List */}
      <div className="space-y-4">
        {filteredDoubts.map((doubt, index) => (
          <motion.div
            key={doubt.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className={doubt.resolved ? 'opacity-75' : ''}>
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-primary-700">
                    {getInitials(doubt.student.name)}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-neutral-900">{doubt.student.name}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-neutral-100 text-xs text-neutral-600">
                          {doubt.topic}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500">{formatRelativeTime(doubt.createdAt)}</p>
                    </div>
                    {doubt.resolved ? (
                      <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <HiOutlineCheckCircle className="h-3 w-3" /> Resolved
                      </span>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => setResponseModal({ open: true, doubt })}
                      >
                        Respond
                      </Button>
                    )}
                  </div>

                  <p className="mt-3 text-neutral-700">{doubt.question}</p>

                  {doubt.resolved && doubt.response && (
                    <div className="mt-4 p-3 rounded-lg bg-green-50 border border-green-100">
                      <p className="text-xs text-green-600 font-medium mb-1">Your Response:</p>
                      <p className="text-sm text-green-800">{doubt.response}</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        {filteredDoubts.length === 0 && (
          <Card className="text-center py-12">
            <HiOutlineChatAlt2 className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
            <h3 className="font-medium text-neutral-900 mb-2">No doubts found</h3>
            <p className="text-neutral-500 text-sm">
              {filter === 'pending' ? 'All doubts have been resolved!' : 'No doubts in this category'}
            </p>
          </Card>
        )}
      </div>

      {/* Response Modal */}
      <Modal
        isOpen={responseModal.open}
        onClose={() => setResponseModal({ open: false, doubt: null })}
        title="Respond to Query"
        size="md"
      >
        {responseModal.doubt && (
          <>
            <div className="mb-4 p-4 rounded-lg bg-neutral-50">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium text-neutral-900">{responseModal.doubt.student.name}</span>
                <span className="text-xs text-neutral-500">{formatDate(responseModal.doubt.createdAt)}</span>
              </div>
              <p className="text-neutral-700 text-sm">{responseModal.doubt.question}</p>
            </div>
            <TextArea
              label="Your Response"
              placeholder="Type your response here..."
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              rows={4}
            />
            <ModalFooter>
              <Button variant="outline" onClick={() => setResponseModal({ open: false, doubt: null })}>
                Cancel
              </Button>
              <Button onClick={handleRespond} disabled={!response.trim()}>
                Send Response
              </Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </PageWrapper>
  )
}

export default DoubtsFeedback
