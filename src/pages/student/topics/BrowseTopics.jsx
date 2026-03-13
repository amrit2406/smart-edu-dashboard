import { useState } from 'react';
import { Search, Filter, BookOpen, Clock, Users, Star, Play } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import PageWrapper from '../../../components/layout/PageWrapper';

const topicsData = [
  {
    id: 1,
    title: 'Differential Equations',
    description: 'Learn to solve ordinary and partial differential equations with practical applications.',
    category: 'Mathematics',
    lessons: 12,
    duration: '6 hours',
    students: 234,
    rating: 4.8,
    progress: 75,
    enrolled: true,
    thumbnail: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
  },
  {
    id: 2,
    title: 'Matrix Operations',
    description: 'Master matrix algebra including multiplication, inversion, and eigenvalues.',
    category: 'Linear Algebra',
    lessons: 8,
    duration: '4 hours',
    students: 189,
    rating: 4.9,
    progress: 90,
    enrolled: true,
    thumbnail: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
  },
  {
    id: 3,
    title: 'Probability Theory',
    description: 'Understand probability distributions, random variables, and statistical inference.',
    category: 'Statistics',
    lessons: 15,
    duration: '8 hours',
    students: 312,
    rating: 4.7,
    progress: 45,
    enrolled: true,
    thumbnail: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  },
  {
    id: 4,
    title: 'Complex Analysis',
    description: 'Explore complex numbers, analytic functions, and contour integration.',
    category: 'Mathematics',
    lessons: 10,
    duration: '5 hours',
    students: 156,
    rating: 4.6,
    progress: 0,
    enrolled: false,
    thumbnail: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
  },
  {
    id: 5,
    title: 'Numerical Methods',
    description: 'Learn computational algorithms for solving mathematical problems.',
    category: 'Applied Math',
    lessons: 14,
    duration: '7 hours',
    students: 201,
    rating: 4.5,
    progress: 0,
    enrolled: false,
    thumbnail: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
  },
  {
    id: 6,
    title: 'Graph Theory',
    description: 'Study graphs, trees, networks, and their algorithmic applications.',
    category: 'Discrete Math',
    lessons: 11,
    duration: '5.5 hours',
    students: 178,
    rating: 4.8,
    progress: 0,
    enrolled: false,
    thumbnail: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
  },
];

const categories = ['All', 'Mathematics', 'Linear Algebra', 'Statistics', 'Applied Math', 'Discrete Math'];

const BrowseTopics = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showEnrolledOnly, setShowEnrolledOnly] = useState(false);

  const filteredTopics = topicsData.filter((topic) => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || topic.category === selectedCategory;
    const matchesEnrolled = !showEnrolledOnly || topic.enrolled;
    return matchesSearch && matchesCategory && matchesEnrolled;
  });

  return (
    <PageWrapper
      title="Browse Topics"
      subtitle="Explore and enroll in courses to enhance your learning"
    >
      {/* Search and Filters */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showEnrolledOnly}
              onChange={(e) => setShowEnrolledOnly(e.target.checked)}
              className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
            />
            <span className="text-sm">My Courses</span>
          </label>
        </div>
      </Card>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTopics.map((topic) => (
          <Card key={topic.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div
              className="h-32 flex items-center justify-center"
              style={{ background: topic.thumbnail }}
            >
              <BookOpen className="w-12 h-12 text-white opacity-50" />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                  {topic.category}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-medium">{topic.rating}</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{topic.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{topic.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{topic.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{topic.students}</span>
                </div>
              </div>

              {topic.enrolled ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium">{topic.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>
                  <Button variant="primary" className="w-full" icon={Play}>
                    {topic.progress > 0 ? 'Continue Learning' : 'Start Learning'}
                  </Button>
                </div>
              ) : (
                <Button variant="outline" className="w-full">
                  Enroll Now
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filteredTopics.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No topics found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      )}
    </PageWrapper>
  );
};

export default BrowseTopics;
