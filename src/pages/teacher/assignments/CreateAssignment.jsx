import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiOutlineUpload } from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import InputField, { TextArea, Select } from '@/components/common/InputField'
import { PageWrapper } from '@/components/layout/PageWrapper'

export function CreateAssignment() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    topic: '',
    dueDate: '',
    dueTime: '',
    totalMarks: '100',
    attachments: [],
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)
    navigate('/teacher/assignments')
  }

  return (
    <PageWrapper
      title="Create Assignment"
      description="Create a new assignment for your students"
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Assignment Details</h3>
              <div className="space-y-4">
                <InputField
                  label="Title"
                  name="title"
                  placeholder="e.g., Data Structures Assignment 1"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
                <Select
                  label="Topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  options={[
                    { value: 'ds', label: 'Data Structures' },
                    { value: 'algo', label: 'Algorithms' },
                    { value: 'db', label: 'Database Management' },
                    { value: 'os', label: 'Operating Systems' },
                  ]}
                  required
                />
                <TextArea
                  label="Description"
                  name="description"
                  placeholder="Describe the assignment requirements..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Attachments</h3>
              <div className="border-2 border-dashed border-neutral-200 rounded-lg p-8 text-center">
                <HiOutlineUpload className="h-10 w-10 text-neutral-400 mx-auto mb-3" />
                <p className="text-sm text-neutral-600 mb-2">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-xs text-neutral-400">
                  Supports PDF, DOC, DOCX, PPT, PPTX (Max 10MB)
                </p>
                <input type="file" className="hidden" multiple />
                <Button variant="outline" size="sm" className="mt-4">
                  Browse Files
                </Button>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Deadline</h3>
              <div className="space-y-4">
                <InputField
                  label="Due Date"
                  name="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="Due Time"
                  name="dueTime"
                  type="time"
                  value={formData.dueTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Grading</h3>
              <InputField
                label="Total Marks"
                name="totalMarks"
                type="number"
                value={formData.totalMarks}
                onChange={handleChange}
                required
              />
            </Card>

            <Card>
              <div className="space-y-3">
                <Button type="submit" fullWidth loading={loading}>
                  Create Assignment
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => navigate('/teacher/assignments')}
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

export default CreateAssignment
