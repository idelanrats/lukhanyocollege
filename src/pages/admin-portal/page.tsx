import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

export default function AdminPortalPage() {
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
                <i className="ri-settings-3-line text-2xl text-white"></i>
              </div>
              <h1 className="text-2xl font-bold text-lukhanyo-primary mb-2">Admin Portal</h1>
              <p className="text-gray-600">Please log in to access the administration dashboard</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Username</label>
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  placeholder="Enter your admin username"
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
              <h1 className="text-3xl font-bold mb-2">Admin Portal</h1>
              <p className="text-lukhanyo-accent">Welcome back, Dr. Mandla Sithole</p>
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
                <p className="text-2xl font-bold text-gray-900">1,247</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-user-line text-green-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Teaching Staff</p>
                <p className="text-2xl font-bold text-gray-900">87</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-parent-line text-orange-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Active Parents</p>
                <p className="text-2xl font-bold text-gray-900">892</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-calendar-line text-purple-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">School Days Left</p>
                <p className="text-2xl font-bold text-gray-900">45</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* System Overview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">System Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-blue-900">Student Enrollment</h3>
                    <i className="ri-arrow-up-line text-green-600"></i>
                  </div>
                  <p className="text-2xl font-bold text-blue-900">1,247</p>
                  <p className="text-blue-700 text-sm">+23 from last month</p>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-green-900">Attendance Rate</h3>
                    <i className="ri-arrow-up-line text-green-600"></i>
                  </div>
                  <p className="text-2xl font-bold text-green-900">94.2%</p>
                  <p className="text-green-700 text-sm">+1.2% from last week</p>
                </div>
                
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-yellow-900">Fee Collection</h3>
                    <i className="ri-arrow-down-line text-red-600"></i>
                  </div>
                  <p className="text-2xl font-bold text-yellow-900">87.5%</p>
                  <p className="text-yellow-700 text-sm">-2.1% from target</p>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-purple-900">Academic Average</h3>
                    <i className="ri-arrow-up-line text-green-600"></i>
                  </div>
                  <p className="text-2xl font-bold text-purple-900">76.8%</p>
                  <p className="text-purple-700 text-sm">+3.2% from last term</p>
                </div>
              </div>
            </div>

            {/* Department Management */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Department Overview</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <i className="ri-calculator-line text-blue-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Mathematics Department</h3>
                      <p className="text-gray-600 text-sm">12 teachers • 340 students</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">78.5%</p>
                    <p className="text-gray-500 text-sm">Avg. Performance</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <i className="ri-flask-line text-green-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Science Department</h3>
                      <p className="text-gray-600 text-sm">15 teachers • 425 students</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-blue-600">74.2%</p>
                    <p className="text-gray-500 text-sm">Avg. Performance</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <i className="ri-book-line text-purple-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Languages Department</h3>
                      <p className="text-gray-600 text-sm">18 teachers • 520 students</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">81.3%</p>
                    <p className="text-gray-500 text-sm">Avg. Performance</p>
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
                  <i className="ri-user-add-line mr-2"></i>Add New User
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-notification-line mr-2"></i>Send Announcement
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-file-list-line mr-2"></i>Generate Reports
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-settings-line mr-2"></i>System Settings
                </Button>
              </div>
            </div>

            {/* Pending Approvals */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Pending Approvals</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Leave Requests</p>
                    <p className="text-gray-600 text-sm">5 pending approvals</p>
                  </div>
                  <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm">5</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Budget Requests</p>
                    <p className="text-gray-600 text-sm">3 pending reviews</p>
                  </div>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">3</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">New Enrollments</p>
                    <p className="text-gray-600 text-sm">12 applications</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">12</span>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">System Status</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-900">Student Portal</span>
                  </div>
                  <span className="text-green-600 text-sm">Online</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-900">Teacher Portal</span>
                  </div>
                  <span className="text-green-600 text-sm">Online</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-gray-900">Payment System</span>
                  </div>
                  <span className="text-yellow-600 text-sm">Maintenance</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-900">Database</span>
                  </div>
                  <span className="text-green-600 text-sm">Online</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-add-line text-blue-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">New teacher registered</p>
                    <p className="text-xs text-gray-500">Ms. Nomsa Dlamini - Mathematics</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <i className="ri-notification-line text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Announcement published</p>
                    <p className="text-xs text-gray-500">Sports Day schedule</p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <i className="ri-file-line text-purple-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Report generated</p>
                    <p className="text-xs text-gray-500">Monthly attendance report</p>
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
