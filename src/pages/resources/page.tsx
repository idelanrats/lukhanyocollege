
import { useState } from 'react';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

export default function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Resources', icon: 'ri-folder-line' },
    { id: 'textbooks', name: 'Textbooks', icon: 'ri-book-line' },
    { id: 'videos', name: 'Video Lessons', icon: 'ri-video-line' },
    { id: 'worksheets', name: 'Worksheets', icon: 'ri-file-text-line' },
    { id: 'presentations', name: 'Presentations', icon: 'ri-slideshow-line' },
    { id: 'tools', name: 'Learning Tools', icon: 'ri-tools-line' }
  ];

  const resources = [
    {
      id: 1,
      title: 'Advanced Mathematics Textbook',
      description: 'Comprehensive guide covering algebra, geometry, and calculus for high school students.',
      category: 'textbooks',
      subject: 'Mathematics',
      grade: 'Grades 9-12',
      type: 'PDF',
      size: '15.2 MB',
      downloads: 1247,
      rating: 4.8,
      image: 'https://readdy.ai/api/search-image?query=Mathematics%20textbook%20cover%20design%2C%20modern%20educational%20book%20layout%2C%20algebra%20and%20calculus%20symbols%2C%20professional%20academic%20publication%2C%20clean%20and%20organized%20design&width=300&height=200&seq=math-textbook&orientation=landscape'
    },
    {
      id: 2,
      title: 'Science Lab Safety Video Series',
      description: 'Essential safety protocols and procedures for conducting safe science experiments.',
      category: 'videos',
      subject: 'Science',
      grade: 'Grades 6-12',
      type: 'Video',
      size: '245 MB',
      downloads: 892,
      rating: 4.9,
      image: 'https://readdy.ai/api/search-image?query=Science%20laboratory%20safety%20equipment%20and%20procedures%2C%20students%20wearing%20safety%20goggles%2C%20modern%20chemistry%20lab%20setting%2C%20educational%20safety%20demonstration%2C%20bright%20and%20clean%20environment&width=300&height=200&seq=science-safety&orientation=landscape'
    },
    {
      id: 3,
      title: 'English Grammar Worksheets',
      description: 'Interactive worksheets covering parts of speech, sentence structure, and writing skills.',
      category: 'worksheets',
      subject: 'English',
      grade: 'Grades 3-8',
      type: 'PDF',
      size: '8.7 MB',
      downloads: 2156,
      rating: 4.6,
      image: 'https://readdy.ai/api/search-image?query=English%20grammar%20worksheet%20pages%2C%20educational%20materials%20with%20text%20exercises%2C%20clean%20paper%20layout%2C%20language%20learning%20resources%2C%20organized%20educational%20content&width=300&height=200&seq=english-worksheets&orientation=landscape'
    },
    {
      id: 4,
      title: 'World History Timeline Presentation',
      description: 'Interactive timeline covering major historical events from ancient civilizations to modern times.',
      category: 'presentations',
      subject: 'History',
      grade: 'Grades 6-12',
      type: 'PowerPoint',
      size: '42.1 MB',
      downloads: 756,
      rating: 4.7,
      image: 'https://readdy.ai/api/search-image?query=Historical%20timeline%20presentation%20slides%2C%20world%20history%20educational%20content%2C%20ancient%20civilizations%20to%20modern%20era%2C%20professional%20academic%20presentation%20design%2C%20colorful%20and%20engaging%20layout&width=300&height=200&seq=history-timeline&orientation=landscape'
    },
    {
      id: 5,
      title: 'Interactive Periodic Table Tool',
      description: 'Digital tool for exploring chemical elements with detailed information and properties.',
      category: 'tools',
      subject: 'Chemistry',
      grade: 'Grades 9-12',
      type: 'Web App',
      size: 'Online',
      downloads: 1834,
      rating: 4.9,
      image: 'https://readdy.ai/api/search-image?query=Interactive%20periodic%20table%20of%20elements%2C%20chemistry%20education%20tool%2C%20colorful%20element%20blocks%2C%20modern%20digital%20interface%2C%20scientific%20educational%20technology&width=300&height=200&seq=periodic-table&orientation=landscape'
    },
    {
      id: 6,
      title: 'Creative Writing Prompts Collection',
      description: 'Inspiring writing prompts to spark creativity and improve writing skills across all genres.',
      category: 'worksheets',
      subject: 'English',
      grade: 'Grades 4-12',
      type: 'PDF',
      size: '12.3 MB',
      downloads: 1456,
      rating: 4.5,
      image: 'https://readdy.ai/api/search-image?query=Creative%20writing%20prompts%20and%20inspiration%20pages%2C%20colorful%20educational%20materials%2C%20writing%20exercises%20and%20activities%2C%20modern%20educational%20design%2C%20engaging%20layout%20for%20students&width=300&height=200&seq=writing-prompts&orientation=landscape'
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return 'ri-file-pdf-line';
      case 'video': return 'ri-video-line';
      case 'powerpoint': return 'ri-slideshow-line';
      case 'web app': return 'ri-global-line';
      default: return 'ri-file-line';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return 'text-red-600 bg-red-100';
      case 'video': return 'text-blue-600 bg-blue-100';
      case 'powerpoint': return 'text-orange-600 bg-orange-100';
      case 'web app': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Learning Resources</h1>
            <p className="text-xl text-sky-300 max-w-3xl mx-auto">
              Comprehensive collection of educational materials, tools, and resources to support learning at every level.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-sky-500 text-white'
                      : 'bg-white text-gray-600 hover:bg-sky-50 hover:text-sky-600 border border-gray-300'
                  }`}
                >
                  <i className={`${category.icon} mr-2`}></i>
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-book-line text-blue-600 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-gray-900">1,247</p>
            <p className="text-sm text-gray-600">Total Resources</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-download-line text-green-600 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-gray-900">45,892</p>
            <p className="text-sm text-gray-600">Downloads</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-star-line text-purple-600 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-gray-900">4.7</p>
            <p className="text-sm text-gray-600">Avg Rating</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-refresh-line text-orange-600 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-gray-900">Weekly</p>
            <p className="text-sm text-gray-600">Updates</p>
          </Card>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => (
            <Card key={resource.id} hover className="overflow-hidden group">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
                    <i className={`${getTypeIcon(resource.type)} mr-1`}></i>
                    {resource.type}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{resource.description}</p>
                </div>

                {/* Meta Info */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subject:</span>
                    <span className="font-medium text-sky-600">{resource.subject}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Grade Level:</span>
                    <span className="font-medium text-gray-700">{resource.grade}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">File Size:</span>
                    <span className="font-medium text-gray-700">{resource.size}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <i className="ri-download-line mr-1"></i>
                      {resource.downloads.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <i className="ri-star-fill mr-1 text-yellow-400"></i>
                      {resource.rating}
                    </span>
                  </div>
                  <Button variant="primary" size="sm">
                    <i className="ri-download-line mr-2"></i>
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-search-line text-gray-400 text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No resources found</h3>
            <p className="text-gray-600">Try adjusting your search terms or category filter.</p>
          </div>
        )}

        {/* Upload Section */}
        <div className="mt-16">
          <Card className="p-8 text-center bg-gradient-to-r from-sky-50 to-blue-50 border-sky-200">
            <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-upload-cloud-line text-sky-600 text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Share Your Resources</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Help other educators by sharing your teaching materials, lesson plans, and educational resources with our community.
            </p>
            <Button variant="primary" size="lg">
              <i className="ri-upload-line mr-2"></i>
              Upload Resource
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
