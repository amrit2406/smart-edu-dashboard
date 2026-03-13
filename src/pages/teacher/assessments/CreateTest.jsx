import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi'
import { Card } from '@/components/common/Card'
import Button from '@/components/common/Button'
import InputField, { TextArea, Select } from '@/components/common/InputField'
import { PageWrapper } from '@/components/layout/PageWrapper'

export function CreateTest() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    topic: '',
    duration: '60',
    totalMarks: '100',
    scheduledDate: '',
    scheduledTime: '',
    questions: [{ question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 5 }],
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...formData.questions]
    newQuestions[index][field] = value
    setFormData({ ...formData, questions: newQuestions })
  }

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...formData.questions]
    newQuestions[qIndex].options[oIndex] = value
    setFormData({ ...formData, questions: newQuestions })
  }

  const addQuestion = () => {
    setFormData({
      ...formData,
      questions: [...formData.questions, { question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 5 }],
    })
  }

  const removeQuestion = (index) => {
    if (formData.questions.length > 1) {
      const newQuestions = formData.questions.filter((_, i) => i !== index)
      setFormData({ ...formData, questions: newQuestions })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)
    navigate('/teacher/assessments')
  }

  return (
    <PageWrapper
      title="Create Test"
      description="Create a new assessment for your students"
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Test Details</h3>
              <div className="space-y-4">
                <InputField
                  label="Test Title"
                  name="title"
                  placeholder="e.g., Mid-Term Examination"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    options={[
                      { value: 'ds', label: 'Data Structures' },
                      { value: 'algo', label: 'Algorithms' },
                      { value: 'db', label: 'Database Management' },
                    ]}
                    required
                  />
                  <Select
                    label="Duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    options={[
                      { value: '30', label: '30 minutes' },
                      { value: '60', label: '1 hour' },
                      { value: '90', label: '1.5 hours' },
                      { value: '120', label: '2 hours' },
                    ]}
                  />
                </div>
              </div>
            </Card>

            {/* Questions */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-neutral-900">Questions</h3>
                <Button type="button" variant="outline" size="sm" icon={HiOutlinePlus} onClick={addQuestion}>
                  Add Question
                </Button>
              </div>

              <div className="space-y-6">
                {formData.questions.map((q, qIndex) => (
                  <div key={qIndex} className="p-4 rounded-lg bg-neutral-50 border border-neutral-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-neutral-600">
                        Question {qIndex + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <InputField
                          type="number"
                          placeholder="Marks"
                          value={q.marks}
                          onChange={(e) => handleQuestionChange(qIndex, 'marks', parseInt(e.target.value))}
                          inputClassName="w-20 text-center"
                        />
                        {formData.questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeQuestion(qIndex)}
                            className="p-2 rounded text-neutral-400 hover:text-red-600"
                          >
                            <HiOutlineTrash className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <TextArea
                      placeholder="Enter your question..."
                      value={q.question}
                      onChange={(e) => handleQuestionChange(qIndex, 'question', e.target.value)}
                      rows={2}
                      className="mb-4"
                    />

                    <div className="space-y-2">
                      {q.options.map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`correct-${qIndex}`}
                            checked={q.correctAnswer === oIndex}
                            onChange={() => handleQuestionChange(qIndex, 'correctAnswer', oIndex)}
                            className="h-4 w-4 text-primary-500 focus:ring-primary-500"
                          />
                          <InputField
                            placeholder={`Option ${oIndex + 1}`}
                            value={option}
                            onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                            inputClassName="text-sm"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Schedule</h3>
              <div className="space-y-4">
                <InputField
                  label="Date"
                  name="scheduledDate"
                  type="date"
                  value={formData.scheduledDate}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="Time"
                  name="scheduledTime"
                  type="time"
                  value={formData.scheduledTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Total Questions</span>
                  <span className="font-medium text-neutral-900">{formData.questions.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Total Marks</span>
                  <span className="font-medium text-neutral-900">
                    {formData.questions.reduce((sum, q) => sum + (q.marks || 0), 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Duration</span>
                  <span className="font-medium text-neutral-900">{formData.duration} min</span>
                </div>
              </div>
            </Card>

            <Card>
              <div className="space-y-3">
                <Button type="submit" fullWidth loading={loading}>
                  Create Test
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => navigate('/teacher/assessments')}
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

export default CreateTest
