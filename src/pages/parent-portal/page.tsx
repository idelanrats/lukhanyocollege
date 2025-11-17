import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

export default function ParentPortalPage() {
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
                <i className="ri-parent-line text-2xl text-white"></i>
              </div>
              <h1 className="text-2xl font-bold text-lukhanyo-primary mb-2">Parent Portal</h1>
              <p className="text-gray-600">Please log in to access your child's information</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Parent ID</label>
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  placeholder="Enter your parent ID"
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
              <h1 className="text-3xl font-bold mb-2">Parent Portal</h1>
              <p className="text-lukhanyo-accent">Welcome back, Mr. & Mrs. Mthembu</p>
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
        {/* Child Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Child</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border-2 border-lukhanyo-accent rounded-lg bg-lukhanyo-accent/5">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-lukhanyo-primary rounded-full flex items-center justify-center">
                  <i className="ri-user-line text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Thabo Mthembu</h3>
                  <p className="text-gray-600 text-sm">Grade 11A • Student ID: 2024001</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg hover:border-lukhanyo-accent cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center">
                  <i className="ri-user-line text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Nomsa Mthembu</h3>
                  <p className="text-gray-600 text-sm">Grade 8B • Student ID: 2024002</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-trophy-line text-green-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Overall Average</p>
                <p className="text-2xl font-bold text-gray-900">78%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-calendar-check-line text-blue-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Attendance Rate</p>
                <p className="text-2xl font-bold text-gray-900">94%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-money-dollar-circle-line text-orange-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Outstanding Fees</p>
                <p className="text-2xl font-bold text-gray-900">R2,500</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-notification-line text-purple-600 text-xl"></i>
              </div>
              <div>
                <p className="text-gray-600 text-sm">New Messages</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Academic Progress */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Academic Progress - Thabo Mthembu</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">Mathematics</span>
                    <span className="text-green-600 font-bold">82%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '82%'}}></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Excellent progress in algebra and trigonometry</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">Physical Sciences</span>
                    <span className="text-blue-600 font-bold">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '78%'}}></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Strong performance in physics, needs improvement in chemistry</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">English Home Language</span>
                    <span className="text-green-600 font-bold">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Outstanding writing skills and comprehension</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">History</span>
                    <span className="text-yellow-600 font-bold">72%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '72%'}}></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Good understanding, could improve essay structure</p>
                </div>
              </div>
            </div>

            {/* Attendance Overview */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Attendance Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">This Month</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Present</span>
                      <span className="font-semibold text-green-600">18 days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Absent</span>
                      <span className="font-semibold text-red-600">1 day</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Late</span>
                      <span className="font-semibold text-yellow-600">2 times</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Recent Absences</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">March 15, 2024</span>
                      <span className="text-red-600">Sick Leave</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">March 8, 2024</span>
                      <span className="text-yellow-600">Late (10 min)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">March 3, 2024</span>
                      <span className="text-yellow-600">Late (5 min)</span>
                    </div>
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
                  <i className="ri-money-dollar-circle-line mr-2"></i>Pay School Fees
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-calendar-line mr-2"></i>Book Parent Meeting
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-file-download-line mr-2"></i>Download Reports
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <i className="ri-message-line mr-2"></i>Contact Teacher
                </Button>
              </div>
            </div>

            {/* Fee Statement */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Fee Statement</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tuition Fees</span>
                  <span className="font-semibold">R15,000</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Paid to Date</span>
                  <span className="font-semibold text-green-600">R12,500</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Outstanding</span>
                  <span className="font-semibold text-red-600">R2,500</span>
                </div>
                <hr className="my-4" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">Next Payment Due</span>
                  <span className="font-semibold text-red-600">March 31</span>
                </div>
                
                <Button variant="primary" className="w-full mt-4 bg-lukhanyo-primary">
                  Make Payment
                </Button>
              </div>
            </div>

            {/* School Announcements */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">School Announcements</h2>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Parent-Teacher Meetings</h3>
                  <p className="text-blue-700 text-sm">Scheduled for April 5-7. Please book your slot online.</p>
                  <p className="text-blue-600 text-xs mt-1">Posted 2 days ago</p>
                </div>
                
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-yellow-900 mb-2">Sports Day</h3>
                  <p className="text-yellow-700 text-sm">Annual sports day on April 15. Volunteers needed.</p>
                  <p className="text-yellow-600 text-xs mt-1">Posted 1 week ago</p>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-2">Academic Excellence</h3>
                  <p className="text-green-700 text-sm">Congratulations to our top performers this term!</p>
                  <p className="text-green-600 text-xs mt-1">Posted 2 weeks ago</p>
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
