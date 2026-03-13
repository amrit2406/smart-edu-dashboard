import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlinePlay,
  HiOutlineDownload,
  HiOutlineTrash,
  HiOutlineClock,
  HiOutlineEye,
} from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { lectureService } from '@/services/lectureService'
import { formatDate, formatDuration } from '@/utils/formatters'

export function RecordedLectures() {
  const [recordings, setRecordings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecordings = async () => {
      try {
        const data = await lectureService.getRecordedLectures()
        setRecordings(data)
      } catch (error) {
        console.error('Failed to fetch recordings:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchRecordings()
  }, [])

  return (
    <PageWrapper
      title="Lectures"
      description="View and manage your recorded lectures"
    >
      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 p-1 bg-neutral-100 rounded-lg w-fit">
        <Link to="/teacher/lectures">
          <button className="px-4 py-2 rounded-md text-sm font-medium text-neutral-600 hover:text-neutral-900">
            Scheduled
          </button>
        </Link>
        <Link to="/teacher/lectures/recorded">
          <button className="px-4 py-2 rounded-md text-sm font-medium bg-white text-neutral-900 shadow-sm">
            Recorded
          </button>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 rounded-xl bg-neutral-100 animate-pulse" />
          ))}
        </div>
      ) : recordings.length === 0 ? (
        <Card className="text-center py-12">
          <HiOutlinePlay className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
          <h3 className="font-medium text-neutral-900 mb-2">No recordings yet</h3>
          <p className="text-neutral-500 text-sm">
            Recordings will appear here after you complete live lectures
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recordings.map((recording, index) => (
            <motion.div
              key={recording.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card hover padding="none" className="overflow-hidden">
                {/* Thumbnail */}
                <div className="relative aspect-video bg-neutral-900 flex items-center justify-center group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity"
                  >
                    <HiOutlinePlay className="h-6 w-6 text-neutral-900 ml-1" />
                  </motion.button>
                  <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/70 text-white text-xs">
                    {formatDuration(recording.duration)}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-neutral-900 mb-1 line-clamp-1">
                    {recording.title}
                  </h3>
                  <p className="text-sm text-neutral-500 mb-3">{recording.topic}</p>

                  <div className="flex items-center gap-4 text-sm text-neutral-400 mb-4">
                    <span className="flex items-center gap-1">
                      <HiOutlineClock className="h-4 w-4" />
                      {formatDate(recording.scheduledAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiOutlineEye className="h-4 w-4" />
                      {recording.attendees} views
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" fullWidth icon={HiOutlineDownload}>
                      Download
                    </Button>
                    <button className="p-2 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50">
                      <HiOutlineTrash className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </PageWrapper>
  )
}

export default RecordedLectures
