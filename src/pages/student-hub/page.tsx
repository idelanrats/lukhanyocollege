
import { useState } from 'react';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

export default function StudentHubPage() {
  const [selectedClass, setSelectedClass] = useState('math');

  const classes = [
    { id: 'math', name: 'Mathematics', teacher: 'Ms. Johnson', grade: 'A-', progress: 85 },
    { id: 'science', name: 'Science', teacher: 'Mr. Davis', grade: 'B+', progress: 78 },
    { id: 'english', name: 'English', teacher: 'Mrs. Smith', grade: 'A', progress: 92 },
    { id: 'history', name: 'History', teacher: 'Mr. Wilson', grade: 'B', progress: 73 }
  ];

  const assignments = [
    { title: 'Algebra Quiz', subject: 'Mathematics', due: '2024-01-15', status: 'pending', priority: 'high' },
    { title: 'Science Project', subject: 'Science', due: '2024-01-18', status: 'in-progress', priority: 'medium' },
    { title: 'Essay Writing', subject: 'English', due: '2024-01-20', status: 'completed', priority: 'low' },
    { title: 'History Report', subject: 'History', due: '2024-01-22', status: 'pending', priority: 'medium' }
  ];

  const announcements = [
    { title: 'Spring Concert Rehearsal', date: '2024-01-16', type: 'event' },
    { title: 'Library Hours Extended', date: '2024-01-14', type: 'notice' },
    { title: 'Science Fair Registration', date: '2024-01-12', type: 'deadline' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in-progress': return 'text-yellow-600 bg-yellow-100';
      case 'pending': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Student Dashboard</h1>
              <p className="text-sky-300 mt-2">Welcome back, Alex!</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-sky-300">Current GPA</p>
                <p className="text-2xl font-bold">3.7</p>
              </div>
              <div className="w-16 h-16 bg-sky-500 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-2xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-4 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="ri-book-line text-blue-600 text-xl"></i>
                </div>
                <p className="text-2xl font-bold text-gray-900">4</p>
                <p className="text-sm text-gray-600">Active Classes</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="ri-task-line text-yellow-600 text-xl"></i>
                </div>
                <p className="text-2xl font-bold text-gray-900">3</p>
                <p className="text-sm text-gray-600">Pending Tasks</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="ri-trophy-line text-green-600 text-xl"></i>
                </div>
                <p className="text-2xl font-bold text-gray-900">12</p>
                <p className="text-sm text-gray-600">Achievements</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="ri-calendar-line text-purple-600 text-xl"></i>
                </div>
                <p className="text-2xl font-bold text-gray-900">2</p>
                <p className="text-sm text-gray-600">Upcoming Events</p>
              </Card>
            </div>

            {/* Classes Overview */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">My Classes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {classes.map((cls) => (
                  <div
                    key={cls.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedClass === cls.id
                        ? 'border-sky-500 bg-sky-50'
                        : 'border-gray-200 hover:border-sky-300'
                    }`}
                    onClick={() => setSelectedClass(cls.id)}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{cls.name}</h3>
                        <p className="text-sm text-gray-600">{cls.teacher}</p>
                      </div>
                      <span className="text-lg font-bold text-sky-600">{cls.grade}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-sky-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${cls.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{cls.progress}% Complete</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Assignments */}
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Assignments</h2>
                <Button variant="outline" size="sm">
                  <i className="ri-add-line mr-2"></i>
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {assignments.map((assignment, index) => (
                  <div
                    key={index}
                    className={`p-4 border-l-4 bg-white rounded-lg shadow-sm ${getPriorityColor(assignment.priority)}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
                        <p className="text-sm text-gray-600">{assignment.subject}</p>
                        <p className="text-xs text-gray-500 mt-1">Due: {assignment.due}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
                        {assignment.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="primary" className="w-full justify-start">
                  <i className="ri-book-open-line mr-3"></i>
                  Study Materials
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-calendar-check-line mr-3"></i>
                  Schedule
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-message-3-line mr-3"></i>
                  Messages
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-settings-3-line mr-3"></i>
                  Settings
                </Button>
              </div>
            </Card>

            {/* Announcements */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Announcements</h3>
              <div className="space-y-4">
                {announcements.map((announcement, index) => (
                  <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
                    <h4 className="font-medium text-gray-900 text-sm">{announcement.title}</h4>
                    <p className="text-xs text-gray-500">{announcement.date}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Progress Chart */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Assignments Completed</span>
                  <span className="font-semibold">8/10</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Study Hours</span>
                  <span className="font-semibold">15/20</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
