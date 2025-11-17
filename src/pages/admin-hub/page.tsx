
import { useState } from 'react';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

export default function AdminHubPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Students', value: '1,247', change: '+5.2%', icon: 'ri-user-line', color: 'blue' },
    { label: 'Total Teachers', value: '89', change: '+2.1%', icon: 'ri-user-star-line', color: 'green' },
    { label: 'Active Classes', value: '156', change: '+8.3%', icon: 'ri-book-line', color: 'purple' },
    { label: 'School Events', value: '24', change: '+12.5%', icon: 'ri-calendar-event-line', color: 'orange' }
  ];

  const recentActivities = [
    { type: 'user', message: 'New teacher Sarah Wilson registered', time: '2 hours ago' },
    { type: 'event', message: 'Spring Concert scheduled for March 15', time: '4 hours ago' },
    { type: 'system', message: 'System backup completed successfully', time: '6 hours ago' },
    { type: 'alert', message: 'Low attendance alert for Grade 7B', time: '1 day ago' }
  ];

  const pendingTasks = [
    { task: 'Review new teacher applications', priority: 'high', due: 'Today' },
    { task: 'Approve budget for science lab equipment', priority: 'medium', due: 'Tomorrow' },
    { task: 'Schedule parent-teacher conferences', priority: 'high', due: 'Jan 20' },
    { task: 'Update school policies document', priority: 'low', due: 'Jan 25' }
  ];

  const schoolPerformance = [
    { metric: 'Overall Attendance', value: 94, target: 95 },
    { metric: 'Academic Performance', value: 87, target: 85 },
    { metric: 'Teacher Satisfaction', value: 91, target: 90 },
    { metric: 'Parent Engagement', value: 78, target: 80 }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user': return 'ri-user-add-line';
      case 'event': return 'ri-calendar-line';
      case 'system': return 'ri-settings-line';
      case 'alert': return 'ri-alert-line';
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

  const getStatColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 text-blue-600';
      case 'green': return 'bg-green-100 text-green-600';
      case 'purple': return 'bg-purple-100 text-purple-600';
      case 'orange': return 'bg-orange-100 text-orange-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-sky-300 mt-2">School Management System</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-sky-300">System Status</p>
                <p className="text-lg font-bold text-green-400">All Systems Online</p>
              </div>
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
                <i className="ri-shield-user-line text-2xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-200 rounded-lg p-1 mb-8 max-w-2xl">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'users', label: 'User Management' },
            { id: 'content', label: 'Content' },
            { id: 'analytics', label: 'Analytics' },
            { id: 'settings', label: 'Settings' }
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

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <Card key={index} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getStatColor(stat.color)}`}>
                        <i className={`${stat.icon} text-xl`}></i>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* School Performance */}
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">School Performance Metrics</h2>
                <div className="space-y-6">
                  {schoolPerformance.map((metric, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 font-medium">{metric.metric}</span>
                        <span className="text-sm text-gray-500">Target: {metric.target}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all duration-500 ${
                            metric.value >= metric.target ? 'bg-green-500' : 'bg-yellow-500'
                          }`}
                          style={{ width: `${metric.value}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600 mt-1">
                        <span>Current: {metric.value}%</span>
                        <span className={metric.value >= metric.target ? 'text-green-600' : 'text-yellow-600'}>
                          {metric.value >= metric.target ? 'On Target' : 'Below Target'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Activities */}
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activities</h2>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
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
                    <i className="ri-user-add-line mr-3"></i>
                    Add New User
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <i className="ri-calendar-event-line mr-3"></i>
                    Create Event
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <i className="ri-file-text-line mr-3"></i>
                    Generate Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <i className="ri-notification-line mr-3"></i>
                    Send Announcement
                  </Button>
                </div>
              </Card>

              {/* Pending Tasks */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h3>
                <div className="space-y-3">
                  {pendingTasks.map((task, index) => (
                    <div key={index} className={`p-3 border-l-4 rounded-r-lg ${getPriorityColor(task.priority)}`}>
                      <h4 className="font-medium text-gray-900 text-sm">{task.task}</h4>
                      <p className="text-xs text-gray-600 mt-1">Due: {task.due}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* System Status */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Status</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Server Status</span>
                    <span className="text-sm font-medium text-green-600">Online</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Database</span>
                    <span className="text-sm font-medium text-green-600">Connected</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Backup Status</span>
                    <span className="text-sm font-medium text-green-600">Up to Date</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Security</span>
                    <span className="text-sm font-medium text-green-600">Secure</span>
                  </div>
                </div>
              </Card>

              {/* Alerts */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Alerts</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded-r-lg">
                    <p className="text-sm font-medium text-yellow-800">Scheduled Maintenance</p>
                    <p className="text-xs text-yellow-600 mt-1">System update on Jan 20, 2:00 AM</p>
                  </div>
                  <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                    <p className="text-sm font-medium text-blue-800">New Feature Available</p>
                    <p className="text-xs text-blue-600 mt-1">Enhanced reporting tools now live</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
              <Button variant="primary">
                <i className="ri-user-add-line mr-2"></i>
                Add New User
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-user-line text-blue-600 text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Students</h3>
                <p className="text-3xl font-bold text-blue-600 mb-2">1,247</p>
                <p className="text-sm text-gray-600">Active student accounts</p>
                <Button variant="outline" className="w-full mt-4">Manage Students</Button>
              </Card>
              
              <Card className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-user-star-line text-green-600 text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Teachers</h3>
                <p className="text-3xl font-bold text-green-600 mb-2">89</p>
                <p className="text-sm text-gray-600">Teaching staff members</p>
                <Button variant="outline" className="w-full mt-4">Manage Teachers</Button>
              </Card>
              
              <Card className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-shield-user-line text-purple-600 text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Administrators</h3>
                <p className="text-3xl font-bold text-purple-600 mb-2">12</p>
                <p className="text-sm text-gray-600">Admin staff members</p>
                <Button variant="outline" className="w-full mt-4">Manage Admins</Button>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
