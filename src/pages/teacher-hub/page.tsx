
import { useState } from 'react';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

export default function TeacherHubPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const classes = [
    { id: 1, name: 'Mathematics 9A', students: 28, period: '1st Period', room: 'Room 201' },
    { id: 2, name: 'Mathematics 9B', students: 25, period: '3rd Period', room: 'Room 201' },
    { id: 3, name: 'Algebra II', students: 22, period: '5th Period', room: 'Room 201' },
    { id: 4, name: 'AP Calculus', students: 18, period: '7th Period', room: 'Room 201' }
  ];

  const recentActivity = [
    { type: 'assignment', message: 'New assignment submitted by Sarah Johnson', time: '2 hours ago' },
    { type: 'grade', message: 'Graded 15 algebra quizzes', time: '4 hours ago' },
    { type: 'message', message: 'Parent message from Mr. Davis', time: '1 day ago' },
    { type: 'resource', message: 'Uploaded new study materials', time: '2 days ago' }
  ];

  const upcomingTasks = [
    { task: 'Grade Calculus Midterm Exams', due: 'Tomorrow', priority: 'high' },
    { task: 'Prepare Lesson Plan for Week 12', due: 'Jan 20', priority: 'medium' },
    { task: 'Parent-Teacher Conference Prep', due: 'Jan 22', priority: 'high' },
    { task: 'Submit Quarterly Reports', due: 'Jan 25', priority: 'medium' }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'assignment': return 'ri-file-text-line';
      case 'grade': return 'ri-star-line';
      case 'message': return 'ri-message-3-line';
      case 'resource': return 'ri-folder-upload-line';
      default: return 'ri-notification-line';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
              <p className="text-sky-300 mt-2">Welcome back, Ms. Johnson!</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-sky-300">Total Students</p>
                <p className="text-2xl font-bold">93</p>
              </div>
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                <i className="ri-user-star-line text-2xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-200 rounded-lg p-1 mb-8 max-w-md">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'classes', label: 'Classes' },
            { id: 'grades', label: 'Grades' },
            { id: 'resources', label: 'Resources' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-navy-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="p-4 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <i className="ri-group-line text-blue-600 text-xl"></i>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">4</p>
                  <p className="text-sm text-gray-600">Classes</p>
                </Card>
                <Card className="p-4 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <i className="ri-user-line text-green-600 text-xl"></i>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">93</p>
                  <p className="text-sm text-gray-600">Students</p>
                </Card>
                <Card className="p-4 text-center">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <i className="ri-file-list-line text-yellow-600 text-xl"></i>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-gray-600">Assignments</p>
                </Card>
                <Card className="p-4 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <i className="ri-star-line text-purple-600 text-xl"></i>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">4.8</p>
                  <p className="text-sm text-gray-600">Avg Rating</p>
                </Card>
              </div>

              {/* My Classes */}
              <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">My Classes</h2>
                  <Button variant="primary" size="sm">
                    <i className="ri-add-line mr-2"></i>
                    New Class
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {classes.map((cls) => (
                    <div key={cls.id} className="p-4 border border-gray-200 rounded-lg hover:border-sky-300 transition-colors cursor-pointer">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{cls.name}</h3>
                          <p className="text-sm text-gray-600">{cls.period} • {cls.room}</p>
                        </div>
                        <span className="text-sm font-medium text-sky-600">{cls.students} students</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <i className="ri-eye-line mr-1"></i>
                          View
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <i className="ri-edit-line mr-1"></i>
                          Manage
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Activity */}
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className={`${getActivityIcon(activity.type)} text-sky-600 text-sm`}></i>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900 text-sm">{activity.message}</p>
                        <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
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
                    <i className="ri-add-line mr-3"></i>
                    Create Assignment
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <i className="ri-upload-line mr-3"></i>
                    Upload Resource
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <i className="ri-message-3-line mr-3"></i>
                    Send Message
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <i className="ri-calendar-line mr-3"></i>
                    Schedule Event
                  </Button>
                </div>
              </Card>

              {/* Upcoming Tasks */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Tasks</h3>
                <div className="space-y-3">
                  {upcomingTasks.map((task, index) => (
                    <div key={index} className={`p-3 border-l-4 rounded-r-lg ${getPriorityColor(task.priority)}`}>
                      <h4 className="font-medium text-gray-900 text-sm">{task.task}</h4>
                      <p className="text-xs text-gray-600 mt-1">Due: {task.due}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Class Performance */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Class Performance</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Math 9A Average</span>
                      <span className="font-semibold">87%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Assignment Completion</span>
                      <span className="font-semibold">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Attendance Rate</span>
                      <span className="font-semibold">95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'classes' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {classes.map((cls) => (
              <Card key={cls.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{cls.name}</h3>
                  <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                    <i className="ri-group-line text-sky-600"></i>
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  <p className="text-gray-600"><span className="font-medium">Period:</span> {cls.period}</p>
                  <p className="text-gray-600"><span className="font-medium">Room:</span> {cls.room}</p>
                  <p className="text-gray-600"><span className="font-medium">Students:</span> {cls.students}</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="primary" size="sm" className="flex-1">
                    Manage Class
                  </Button>
                  <Button variant="outline" size="sm">
                    <i className="ri-more-line"></i>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
