import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

export default function TeacherPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username && loginData.password) {
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-lukhanyo-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-presentation-line text-2xl text-white"></i>
              </div>
              <h1 className="text-2xl font-bold text-lukhanyo-primary mb-2">Teacher Portal</h1>
              <p className="text-gray-600">Please log in to access your teaching dashboard</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID</label>
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  placeholder="Enter your employee ID"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>
              
              <Button type="submit" variant="primary" className="w-full bg-lukhanyo-primary hover:bg-blue-800">
                Sign In
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <a href="#" className="text-lukhanyo-accent hover:underline text-sm">Forgot your password?</a>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Dashboard Header */}
      <div className="bg-lukhanyo-primary text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Teacher Portal</h1>
              <p className="text-lukhanyo-accent">Welcome back, Ms. Sarah Khumalo</p>
            </div>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-lukhanyo-primary"
              onClick={() => setIsLoggedIn(false)}
            >
              <i className="ri-logout-line mr-2"></i>Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-group-line text-blue-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Students</p>
                <p className="text-2xl font-bold text-gray-900">156</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-book-line text-green-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Classes Today</p>
                <p className="text-2xl font-bold text-gray-900">6</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-file-list-line text-orange-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Assignments to Grade</p>
                <p className="text-2xl font-bold text-gray-900">23</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-calendar-line text-purple-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Meetings This Week</p>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Today's Teaching Schedule</h2>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-lukhanyo-primary rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-calculator-line text-white text-lg"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Grade 11 Mathematics</h3>
                    <p className="text-gray-600 text-sm">Room 201 • Trigonometry</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">08:00 - 08:45</p>
                    <p className="text-green-600 text-sm">Current</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-calculator-line text-white text-lg"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Grade 10 Mathematics</h3>
                    <p className="text-gray-600 text-sm">Room 201 • Algebra</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">08:50 - 09:35</p>
                    <p className="text-gray-500 text-sm">Next</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-calculator-line text-white text-lg"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Grade 12 Mathematics</h3>
                    <p className="text-gray-600 text-sm">Room 201 • Calculus</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">10:00 - 10:45</p>
                    <p className="text-gray-500 text-sm">Upcoming</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Class Performance */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Class Performance Overview</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">Grade 11A Mathematics</h3>
                    <p className="text-gray-600 text-sm">28 students • Last test average</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-green-600">76%</span>
                    <p className="text-green-600 text-sm">+3% from last test</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">Grade 10B Mathematics</h3>
                    <p className="text-gray-600 text-sm">25 students • Last test average</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-yellow-600">68%</span>
                    <p className="text-red-600 text-sm">-2% from last test</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">Grade 12A Mathematics</h3>
                    <p className="text-gray-600 text-sm">22 students • Last test average</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-green-600">82%</span>
                    <p className="text-green-600 text-sm">+5% from last test</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-add-line mr-2"></i>Create Assignment
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-file-list-line mr-2"></i>Grade Assignments
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-calendar-line mr-2"></i>Schedule Meeting
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-notification-line mr-2"></i>Send Announcement
                </Button>
              </div>
            </div>

            {/* Pending Tasks */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Pending Tasks</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Grade Tests</p>
                    <p className="text-gray-600 text-sm">Grade 11A Math Test</p>
                  </div>
                  <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm">Due Today</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Lesson Plans</p>
                    <p className="text-gray-600 text-sm">Next week's plans</p>
                  </div>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">Due Friday</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Parent Meeting</p>
                    <p className="text-gray-600 text-sm">Thabo's progress</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">Tomorrow</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <i className="ri-check-line text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Graded Grade 10B assignments</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-calendar-line text-blue-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Scheduled parent meeting</p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <i className="ri-notification-line text-purple-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Sent class announcement</p>
                    <p className="text-xs text-gray-500">2 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
