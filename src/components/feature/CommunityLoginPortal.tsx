
import { useState } from 'react';

export default function CommunityLoginPortal() {
  const [selectedRole, setSelectedRole] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole && username && password) {
      // Redirect to appropriate portal based on role
      const portalRoutes = {
        parent: '/parent-portal',
        student: '/student-portal',
        teacher: '/teacher-portal',
        administrator: '/admin-portal'
      };
      
      const route = portalRoutes[selectedRole as keyof typeof portalRoutes];
      if (route) {
        window.location.href = route;
      }
    }
  };

  return (
    <section id="community-login-portal" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-lukhanyo-primary mb-4">
              Community Login Portal
            </h2>
            <p className="text-lg text-gray-600">
              Access your personalized dashboard based on your role in the Lukhanyo College community
            </p>
          </div>

          <div className="bg-lukhanyo-primary/5 rounded-xl p-8 max-w-md mx-auto">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-lukhanyo-primary mb-2">
                  Select Your Role
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  required
                >
                  <option value="">Choose your role...</option>
                  <option value="parent">Parent</option>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="administrator">Administrator</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-lukhanyo-primary mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  placeholder="Enter your username"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-lukhanyo-primary mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lukhanyo-accent focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-lukhanyo-accent border-gray-300 rounded focus:ring-lukhanyo-accent"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                  Remember me
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-lukhanyo-primary text-white py-3 rounded-lg font-semibold hover:bg-lukhanyo-primary/90 transition-colors whitespace-nowrap cursor-pointer"
              >
                Sign In
              </button>
            </form>

            {/* Quick Access Links */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center mb-4">Quick Access to Portals:</p>
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="/student-portal" 
                  className="flex items-center justify-center p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                >
                  <i className="ri-user-line mr-2"></i>
                  Student Portal
                </a>
                <a 
                  href="/teacher-portal" 
                  className="flex items-center justify-center p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
                >
                  <i className="ri-presentation-line mr-2"></i>
                  Teacher Portal
                </a>
                <a 
                  href="/parent-portal" 
                  className="flex items-center justify-center p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium"
                >
                  <i className="ri-parent-line mr-2"></i>
                  Parent Portal
                </a>
                <a 
                  href="/admin-portal" 
                  className="flex items-center justify-center p-3 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors text-sm font-medium"
                >
                  <i className="ri-settings-3-line mr-2"></i>
                  Admin Portal
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
