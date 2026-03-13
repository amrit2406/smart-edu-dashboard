import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineMicrophone,
  HiOutlineVideoCamera,
  HiOutlineDesktopComputer,
  HiOutlineChatAlt2,
  HiOutlineUsers,
  HiOutlinePhone,
} from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { PageWrapper } from '@/components/layout/PageWrapper'

export function LiveLecture() {
  const navigate = useNavigate()
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isScreenSharing, setIsScreenSharing] = useState(false)

  const participants = [
    { id: 1, name: 'Emma Wilson', avatar: null },
    { id: 2, name: 'James Chen', avatar: null },
    { id: 3, name: 'Sofia Martinez', avatar: null },
    { id: 4, name: 'Liam Johnson', avatar: null },
    { id: 5, name: 'Alex Thompson', avatar: null },
  ]

  const endLecture = () => {
    navigate('/teacher/lectures')
  }

  return (
    <PageWrapper title="Live Lecture">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Video Area */}
        <div className="lg:col-span-3 space-y-4">
          <Card padding="none" className="overflow-hidden">
            {/* Video Container */}
            <div className="relative aspect-video bg-neutral-900 flex items-center justify-center">
              {isVideoOn ? (
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="h-24 w-24 rounded-full bg-primary-500 flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-white">DJ</span>
                    </div>
                    <p className="text-white font-medium">Dr. Sarah Johnson</p>
                    <p className="text-neutral-400 text-sm">Presenting</p>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <HiOutlineVideoCamera className="h-16 w-16 text-neutral-600 mx-auto mb-2" />
                  <p className="text-neutral-500">Camera is off</p>
                </div>
              )}

              {/* Live indicator */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500 text-white text-sm font-medium">
                  <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                  LIVE
                </span>
                <span className="px-3 py-1 rounded-full bg-black/50 text-white text-sm">
                  01:23:45
                </span>
              </div>

              {/* Participants count */}
              <div className="absolute top-4 right-4">
                <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 text-white text-sm">
                  <HiOutlineUsers className="h-4 w-4" />
                  {participants.length} watching
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="p-4 bg-neutral-50 flex items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMuted(!isMuted)}
                className={`p-4 rounded-full transition-colors ${
                  isMuted ? 'bg-red-100 text-red-600' : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
                }`}
              >
                <HiOutlineMicrophone className="h-6 w-6" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-4 rounded-full transition-colors ${
                  !isVideoOn ? 'bg-red-100 text-red-600' : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
                }`}
              >
                <HiOutlineVideoCamera className="h-6 w-6" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsScreenSharing(!isScreenSharing)}
                className={`p-4 rounded-full transition-colors ${
                  isScreenSharing ? 'bg-primary-100 text-primary-600' : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
                }`}
              >
                <HiOutlineDesktopComputer className="h-6 w-6" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={endLecture}
                className="p-4 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                <HiOutlinePhone className="h-6 w-6 rotate-[135deg]" />
              </motion.button>
            </div>
          </Card>

          {/* Lecture Info */}
          <Card>
            <h3 className="font-semibold text-neutral-900 mb-2">Introduction to Data Structures</h3>
            <p className="text-sm text-neutral-500">Arrays and Linked Lists - Chapter 1</p>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Participants */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-neutral-900">Participants</h3>
              <span className="text-sm text-neutral-500">{participants.length}</span>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {participants.map((p) => (
                <div key={p.id} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary-700">
                      {p.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <span className="text-sm text-neutral-700">{p.name}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Chat */}
          <Card className="flex flex-col h-80">
            <h3 className="font-semibold text-neutral-900 mb-4">Live Chat</h3>
            <div className="flex-1 bg-neutral-50 rounded-lg p-3 overflow-y-auto mb-3">
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-medium text-primary-600">Emma:</span>
                  <p className="text-sm text-neutral-600">Great explanation!</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-green-600">James:</span>
                  <p className="text-sm text-neutral-600">Can you repeat that part about pointers?</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Button size="sm">Send</Button>
            </div>
          </Card>
        </div>
      </div>
    </PageWrapper>
  )
}

export default LiveLecture
