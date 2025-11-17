import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

export default function StudentPortalPage() {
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
                <i className="ri-user-line text-2xl text-white"></i>
              </div>
              <h1 className="text-2xl font-bold text-lukhanyo-primary mb-2">Student Portal</h1>
              <p className="text-gray-600">Please log in to access your student dashboard</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Student Number</label>
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  placeholder="Enter your student number"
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
              <h1 className="text-3xl font-bold mb-2">Student Portal</h1>
              <p className="text-lukhanyo-accent">Welcome back, Thabo Mthembu</p>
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
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-book-line text-green-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Current Average</p>
                <p className="text-2xl font-bold text-gray-900">78%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-calendar-line text-blue-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Attendance</p>
                <p className="text-2xl font-bold text-gray-900">94%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-file-list-line text-orange-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Assignments Due</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-trophy-line text-purple-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Class Rank</p>
                <p className="text-2xl font-bold text-gray-900">5th</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Today's Schedule</h2>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-lukhanyo-primary rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-calculator-line text-white text-lg"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Mathematics</h3>
                    <p className="text-gray-600 text-sm">Room 201 • Mr. Ndaba</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">08:00 - 08:45</p>
                    <p className="text-green-600 text-sm">Current</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-flask-line text-white text-lg"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Physical Sciences</h3>
                    <p className="text-gray-600 text-sm">Lab 1 • Ms. Khumalo</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">08:50 - 09:35</p>
                    <p className="text-gray-500 text-sm">Next</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                    <i className="ri-book-open-line text-white text-lg"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">English Home Language</h3>
                    <p className="text-gray-600 text-sm">Room 105 • Mrs. Smith</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">10:00 - 10:45</p>
                    <p className="text-gray-500 text-sm">Upcoming</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Assignments */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Assignments</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">Algebra Test</h3>
                    <p className="text-gray-600 text-sm">Mathematics • Due: Tomorrow</p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">Pending</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">Chemistry Lab Report</h3>
                    <p className="text-gray-600 text-sm">Physical Sciences • Due: Friday</p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">In Progress</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">Essay: South African History</h3>
                    <p className="text-gray-600 text-sm">History • Submitted</p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">85%</span>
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
                  <i className="ri-file-download-line mr-2"></i>Download Timetable
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-calendar-line mr-2"></i>View Calendar
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-book-line mr-2"></i>Access Library
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-question-line mr-2"></i>Get Help
                </Button>
              </div>
            </div>

            {/* Recent Grades */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Grades</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Mathematics</p>
                    <p className="text-gray-600 text-sm">Test 3</p>
                  </div>
                  <span className="text-green-600 font-bold">82%</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Physical Sciences</p>
                    <p className="text-gray-600 text-sm">Practical</p>
                  </div>
                  <span className="text-blue-600 font-bold">78%</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">English HL</p>
                    <p className="text-gray-600 text-sm">Essay</p>
                  </div>
                  <span className="text-green-600 font-bold">85%</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">History</p>
                    <p className="text-gray-600 text-sm">Assignment</p>
                  </div>
                  <span className="text-yellow-600 font-bold">72%</span>
                </div>
              </div>
            </div>

            {/* Announcements */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Announcements</h2>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Sports Day</h3>
                  <p className="text-blue-700 text-sm">Annual sports day scheduled for next Friday. All students must participate.</p>
                </div>
                
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-yellow-900 mb-2">Exam Timetable</h3>
                  <p className="text-yellow-700 text-sm">June exam timetable now available. Check your student portal for details.</p>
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
