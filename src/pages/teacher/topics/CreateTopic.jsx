import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import InputField, { TextArea } from '@/components/common/InputField'
import { PageWrapper } from '@/components/layout/PageWrapper'

export function CreateTopic() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    chapters: [{ title: '', description: '' }],
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleChapterChange = (index, field, value) => {
    const newChapters = [...formData.chapters]
    newChapters[index][field] = value
    setFormData({ ...formData, chapters: newChapters })
  }

  const addChapter = () => {
    setFormData({
      ...formData,
      chapters: [...formData.chapters, { title: '', description: '' }],
    })
  }

  const removeChapter = (index) => {
    if (formData.chapters.length > 1) {
      const newChapters = formData.chapters.filter((_, i) => i !== index)
      setFormData({ ...formData, chapters: newChapters })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)
    navigate('/teacher/topics')
  }

  return (
    <PageWrapper
      title="Create Topic"
      description="Add a new topic with chapters to your course"
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Topic Details</h3>
              <div className="space-y-4">
                <InputField
                  label="Topic Name"
                  name="name"
                  placeholder="e.g., Data Structures"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <TextArea
                  label="Description"
                  name="description"
                  placeholder="Brief description of the topic..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-neutral-900">Chapters</h3>
                <Button type="button" variant="outline" size="sm" icon={HiOutlinePlus} onClick={addChapter}>
                  Add Chapter
                </Button>
              </div>
              <div className="space-y-4">
                {formData.chapters.map((chapter, index) => (
                  <div key={index} className="p-4 rounded-lg bg-neutral-50 border border-neutral-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-neutral-600">
                        Chapter {index + 1}
                      </span>
                      {formData.chapters.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeChapter(index)}
                          className="p-1 rounded text-neutral-400 hover:text-red-600"
                        >
                          <HiOutlineTrash className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <div className="space-y-3">
                      <InputField
                        placeholder="Chapter title"
                        value={chapter.title}
                        onChange={(e) => handleChapterChange(index, 'title', e.target.value)}
                      />
                      <TextArea
                        placeholder="Chapter description (optional)"
                        value={chapter.description}
                        onChange={(e) => handleChapterChange(index, 'description', e.target.value)}
                        rows={2}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Total Chapters</span>
                  <span className="font-medium text-neutral-900">{formData.chapters.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Status</span>
                  <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
                    Draft
                  </span>
                </div>
              </div>
            </Card>

            <Card>
              <div className="space-y-3">
                <Button type="submit" fullWidth loading={loading}>
                  Create Topic
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => navigate('/teacher/topics')}
                >
                  Cancel
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </PageWrapper>
  )
}

export default CreateTopic
