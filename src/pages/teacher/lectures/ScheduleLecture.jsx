import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlinePlus,
  HiOutlinePlay,
  HiOutlineVideoCamera,
  HiOutlineClock,
  HiOutlineCalendar,
  HiOutlineUsers,
} from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import InputField, { Select, TextArea } from '@/components/common/InputField'
import { Modal, ModalFooter } from '@/components/common/Modal'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { lectureService } from '@/services/lectureService'
import { formatDate, formatTime, formatDuration } from '@/utils/formatters'

const statusColors = {
  scheduled: 'bg-blue-100 text-blue-700',
  live: 'bg-green-100 text-green-700',
  completed: 'bg-neutral-100 text-neutral-700',
}

export function ScheduleLecture() {
  const [lectures, setLectures] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    topic: '',
    description: '',
    date: '',
    time: '',
    duration: '60',
  })

  useEffect(() => {
    fetchLectures()
  }, [])

  const fetchLectures = async () => {
    try {
      const data = await lectureService.getAllLectures()
      setLectures(data)
    } catch (error) {
      console.error('Failed to fetch lectures:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSchedule = async (e) => {
    e.preventDefault()
    const scheduledAt = new Date(`${formData.date}T${formData.time}`).toISOString()
    await lectureService.scheduleLecture({
      title: formData.title,
      topic: formData.topic,
      description: formData.description,
      scheduledAt,
      duration: parseInt(formData.duration),
    })
    setShowModal(false)
    setFormData({ title: '', topic: '', description: '', date: '', time: '', duration: '60' })
    fetchLectures()
  }

  const handleStartLecture = async (lectureId) => {
    await lectureService.startLecture(lectureId)
    fetchLectures()
  }

  return (
    <PageWrapper
      title="Lectures"
      description="Schedule and manage your lectures"
      actions={
        <Button icon={HiOutlinePlus} onClick={() => setShowModal(true)}>
          Schedule Lecture
        </Button>
      }
    >
      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 p-1 bg-neutral-100 rounded-lg w-fit">
        <Link to="/teacher/lectures">
          <button className="px-4 py-2 rounded-md text-sm font-medium bg-white text-neutral-900 shadow-sm">
            Scheduled
          </button>
        </Link>
        <Link to="/teacher/lectures/recorded">
          <button className="px-4 py-2 rounded-md text-sm font-medium text-neutral-600 hover:text-neutral-900">
            Recorded
          </button>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 rounded-xl bg-neutral-100 animate-pulse" />
          ))}
        </div>
      ) : lectures.length === 0 ? (
        <Card className="text-center py-12">
          <HiOutlineVideoCamera className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
          <h3 className="font-medium text-neutral-900 mb-2">No lectures scheduled</h3>
          <p className="text-neutral-500 text-sm mb-4">Get started by scheduling your first lecture</p>
          <Button onClick={() => setShowModal(true)} icon={HiOutlinePlus}>
            Schedule Lecture
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lectures.map((lecture, index) => (
            <motion.div
              key={lecture.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card hover className="h-full flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColors[lecture.status]}`}>
                    {lecture.status}
                  </span>
                  {lecture.status === 'scheduled' && (
                    <Button
                      size="sm"
                      icon={HiOutlinePlay}
                      onClick={() => handleStartLecture(lecture.id)}
                    >
                      Start
                    </Button>
                  )}
                </div>

                <h3 className="font-semibold text-neutral-900 mb-1">{lecture.title}</h3>
                <p className="text-sm text-neutral-500 mb-4">{lecture.topic}</p>

                <div className="mt-auto space-y-2">
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <HiOutlineCalendar className="h-4 w-4" />
                    <span>{formatDate(lecture.scheduledAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <HiOutlineClock className="h-4 w-4" />
                    <span>{formatTime(lecture.scheduledAt)} ({formatDuration(lecture.duration)})</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <HiOutlineUsers className="h-4 w-4" />
                    <span>{lecture.attendees} attendees</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Schedule Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Schedule New Lecture"
        size="md"
      >
        <form onSubmit={handleSchedule} className="space-y-4">
          <InputField
            label="Lecture Title"
            placeholder="e.g., Introduction to Arrays"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <InputField
            label="Topic/Chapter"
            placeholder="e.g., Data Structures - Chapter 1"
            value={formData.topic}
            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
            required
          />
          <TextArea
            label="Description"
            placeholder="Brief description of the lecture..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={2}
          />
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
            <InputField
              label="Time"
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              required
            />
          </div>
          <Select
            label="Duration"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            options={[
              { value: '30', label: '30 minutes' },
              { value: '45', label: '45 minutes' },
              { value: '60', label: '1 hour' },
              { value: '90', label: '1.5 hours' },
              { value: '120', label: '2 hours' },
            ]}
          />
          <ModalFooter>
            <Button variant="outline" type="button" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit">Schedule</Button>
          </ModalFooter>
        </form>
      </Modal>
    </PageWrapper>
  )
}

export default ScheduleLecture
