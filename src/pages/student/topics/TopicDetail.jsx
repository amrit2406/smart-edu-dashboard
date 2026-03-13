import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Users, Star, Play, CheckCircle, Lock, ChevronDown, ChevronUp, FileText, Video } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';

const topicData = {
  id: 1,
  title: 'Differential Equations',
  description: 'Learn to solve ordinary and partial differential equations with practical applications in physics, engineering, and biology.',
  category: 'Mathematics',
  lessons: 12,
  duration: '6 hours',
  students: 234,
  rating: 4.8,
  progress: 75,
  enrolled: true,
  instructor: {
    name: 'Dr. John Smith',
    avatar: 'JS',
    title: 'Mathematics Professor',
  },
  objectives: [
    'Understand first and second-order differential equations',
    'Apply separation of variables technique',
    'Solve linear differential equations with constant coefficients',
    'Use Laplace transforms for solving differential equations',
    'Apply differential equations to real-world problems',
  ],
  modules: [
    {
      id: 1,
      title: 'Introduction to Differential Equations',
      lessons: [
        { id: 1, title: 'What are Differential Equations?', duration: '15 min', type: 'video', completed: true },
        { id: 2, title: 'Classification of DEs', duration: '20 min', type: 'video', completed: true },
        { id: 3, title: 'Practice Problems', duration: '30 min', type: 'exercise', completed: true },
      ],
    },
    {
      id: 2,
      title: 'First-Order Differential Equations',
      lessons: [
        { id: 4, title: 'Separable Equations', duration: '25 min', type: 'video', completed: true },
        { id: 5, title: 'Linear First-Order Equations', duration: '30 min', type: 'video', completed: true },
        { id: 6, title: 'Exact Equations', duration: '25 min', type: 'video', completed: false },
        { id: 7, title: 'Module Quiz', duration: '20 min', type: 'quiz', completed: false },
      ],
    },
    {
      id: 3,
      title: 'Second-Order Differential Equations',
      lessons: [
        { id: 8, title: 'Homogeneous Equations', duration: '30 min', type: 'video', completed: false },
        { id: 9, title: 'Non-Homogeneous Equations', duration: '35 min', type: 'video', completed: false },
        { id: 10, title: 'Variation of Parameters', duration: '25 min', type: 'video', completed: false },
        { id: 11, title: 'Practice Set', duration: '45 min', type: 'exercise', completed: false },
      ],
    },
    {
      id: 4,
      title: 'Laplace Transforms',
      lessons: [
        { id: 12, title: 'Introduction to Laplace Transforms', duration: '30 min', type: 'video', completed: false },
        { id: 13, title: 'Solving DEs with Laplace', duration: '40 min', type: 'video', completed: false },
        { id: 14, title: 'Final Assessment', duration: '60 min', type: 'quiz', completed: false },
      ],
    },
  ],
};

const TopicDetail = () => {
  const { id } = useParams();
  const [expandedModules, setExpandedModules] = useState([1, 2]);

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const getLessonIcon = (type) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'exercise':
        return <FileText className="w-4 h-4" />;
      case 'quiz':
        return <FileText className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  const totalLessons = topicData.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = topicData.modules.reduce(
    (sum, m) => sum + m.lessons.filter((l) => l.completed).length,
    0
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link to="/student/topics" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Topics
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <span className="px-3 py-1 text-sm font-medium bg-white/20 rounded-full">
                {topicData.category}
              </span>
              <h1 className="text-3xl font-bold mt-3">{topicData.title}</h1>
              <p className="text-white/80 mt-2 max-w-2xl">{topicData.description}</p>
              <div className="flex flex-wrap items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{topicData.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{topicData.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{topicData.students} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span>{topicData.rating}</span>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <Card className="p-6 text-foreground w-full lg:w-72">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {topicData.instructor.avatar}
                  </div>
                  <div>
                    <p className="font-medium">{topicData.instructor.name}</p>
                    <p className="text-sm text-muted-foreground">{topicData.instructor.title}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span className="font-medium">{completedLessons}/{totalLessons} lessons</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(completedLessons / totalLessons) * 100}%` }}
                    />
                  </div>
                </div>
                <Button variant="primary" className="w-full" icon={Play}>
                  Continue Learning
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Learning Objectives */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">What You Will Learn</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topicData.objectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{objective}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Course Content */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Course Content</h2>
              <p className="text-sm text-muted-foreground mb-4">
                {topicData.modules.length} modules - {totalLessons} lessons - {topicData.duration} total
              </p>
              <div className="space-y-3">
                {topicData.modules.map((module) => (
                  <div key={module.id} className="border border-border rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleModule(module.id)}
                      className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{module.title}</span>
                        <span className="text-sm text-muted-foreground">
                          {module.lessons.filter((l) => l.completed).length}/{module.lessons.length} completed
                        </span>
                      </div>
                      {expandedModules.includes(module.id) ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </button>
                    {expandedModules.includes(module.id) && (
                      <div className="border-t border-border">
                        {module.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className={`flex items-center justify-between p-4 hover:bg-muted/30 transition-colors cursor-pointer ${
                              lesson.completed ? 'bg-green-50' : ''
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              {lesson.completed ? (
                                <CheckCircle className="w-5 h-5 text-green-500" />
                              ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                              )}
                              <div className="flex items-center gap-2">
                                {getLessonIcon(lesson.type)}
                                <span className={lesson.completed ? 'text-muted-foreground' : ''}>
                                  {lesson.title}
                                </span>
                              </div>
                            </div>
                            <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Your Progress</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-primary">
                    <span className="text-2xl font-bold text-primary">
                      {Math.round((completedLessons / totalLessons) * 100)}%
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Completed</span>
                    <span className="font-medium">{completedLessons} lessons</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Remaining</span>
                    <span className="font-medium">{totalLessons - completedLessons} lessons</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Est. time left</span>
                    <span className="font-medium">2.5 hours</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Achievements</h3>
              <div className="flex gap-2 flex-wrap">
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-500" />
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Lock className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Lock className="w-6 h-6 text-muted-foreground" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetail;
