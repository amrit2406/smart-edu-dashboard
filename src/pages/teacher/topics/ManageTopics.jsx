import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineBookOpen } from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { Modal, ModalFooter } from '@/components/common/Modal'
import { PageWrapper } from '@/components/layout/PageWrapper'

// Mock data
const mockTopics = [
  { id: '1', name: 'Data Structures', chapters: 12, progress: 75, students: 45 },
  { id: '2', name: 'Algorithms', chapters: 15, progress: 60, students: 45 },
  { id: '3', name: 'Database Management', chapters: 10, progress: 90, students: 38 },
  { id: '4', name: 'Operating Systems', chapters: 8, progress: 40, students: 42 },
  { id: '5', name: 'Computer Networks', chapters: 11, progress: 55, students: 40 },
]

export function ManageTopics() {
  const [topics, setTopics] = useState(mockTopics)
  const [deleteModal, setDeleteModal] = useState({ open: false, topic: null })

  const handleDelete = () => {
    if (deleteModal.topic) {
      setTopics(topics.filter((t) => t.id !== deleteModal.topic.id))
      setDeleteModal({ open: false, topic: null })
    }
  }

  return (
    <PageWrapper
      title="Manage Topics"
      description="Create and manage course topics and chapters"
      actions={
        <Link to="/teacher/topics/create">
          <Button icon={HiOutlinePlus}>Add Topic</Button>
        </Link>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-primary-100">
                  <HiOutlineBookOpen className="h-6 w-6 text-primary-600" />
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100">
                    <HiOutlinePencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setDeleteModal({ open: true, topic })}
                    className="p-2 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50"
                  >
                    <HiOutlineTrash className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-semibold text-neutral-900 mb-1">{topic.name}</h3>
              <p className="text-sm text-neutral-500">{topic.chapters} chapters</p>

              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-neutral-500">Progress</span>
                  <span className="font-medium text-neutral-900">{topic.progress}%</span>
                </div>
                <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${topic.progress}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="h-full bg-primary-500 rounded-full"
                  />
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-neutral-100">
                <p className="text-sm text-neutral-500">
                  <span className="font-medium text-neutral-700">{topic.students}</span> students enrolled
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, topic: null })}
        title="Delete Topic"
        description="Are you sure you want to delete this topic? This action cannot be undone."
        size="sm"
      >
        <ModalFooter>
          <Button variant="outline" onClick={() => setDeleteModal({ open: false, topic: null })}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </ModalFooter>
      </Modal>
    </PageWrapper>
  )
}

export default ManageTopics
