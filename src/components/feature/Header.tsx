
import { useState } from 'react';
import Button from '../base/Button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Student Hub', href: '/student-hub' },
    { label: 'Teacher Hub', href: '/teacher-hub' },
    { label: 'Admin Hub', href: '/admin-hub' },
    { label: 'Resources', href: '/resources' },
    { label: 'Calendar', href: '/calendar' }
  ];

  const portalLinks = [
    { label: 'Student Portal', href: '/student-portal', icon: 'ri-user-line' },
    { label: 'Teacher Portal', href: '/teacher-portal', icon: 'ri-presentation-line' },
    { label: 'Parent Portal', href: '/parent-portal', icon: 'ri-parent-line' },
    { label: 'Admin Portal', href: '/admin-portal', icon: 'ri-settings-3-line' }
  ];

  return (
    <header className="bg-lukhanyo-primary text-white shadow-xl relative z-50" style={{ backgroundColor: 'var(--lukhanyo-primary, #0A2540)' }}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-lukhanyo-accent rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--lukhanyo-accent, #FFD700)' }}>
              <i className="ri-graduation-cap-line text-2xl text-lukhanyo-primary" style={{ color: 'var(--lukhanyo-primary, #0A2540)' }}></i>
            </div>
            <div>
              <h1 className="text-xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
                <a href="/" className="hover:text-lukhanyo-accent transition-colors" style={{ '--hover-color': 'var(--lukhanyo-accent, #FFD700)' }}>Lukhanyo College</a>
              </h1>
              <p className="text-lukhanyo-accent text-sm" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}>Igniting the Future of South Africa</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="/" className="text-white hover:text-lukhanyo-accent transition-colors">Home</a>
            
            {/* School Levels Dropdown */}
            <div className="relative group">
              <button className="text-white hover:text-lukhanyo-accent transition-colors flex items-center space-x-1">
                <span>Grade Levels</span>
                <i className="ri-arrow-down-s-line text-sm"></i>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <a href="/foundation" className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-lukhanyo-primary">Foundation Phase (R-3)</a>
                  <a href="/intermediate" className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-lukhanyo-primary">Intermediate Phase (4-6)</a>
                  <a href="/senior" className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-lukhanyo-primary">Senior Phase (7-9)</a>
                  <a href="/fet" className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-lukhanyo-primary">FET Phase (10-12)</a>
                </div>
              </div>
            </div>

            {/* Portal Links */}
            <div className="relative group">
              <button className="text-white hover:text-lukhanyo-accent transition-colors flex items-center space-x-1">
                <span>Portals</span>
                <i className="ri-arrow-down-s-line text-sm"></i>
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  {portalLinks.map((portal) => (
                    <a 
                      key={portal.href}
                      href={portal.href} 
                      className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-lukhanyo-primary"
                    >
                      <i className={`${portal.icon} mr-2`}></i>{portal.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a href="/resources" className="text-white hover:text-lukhanyo-accent transition-colors">Resources</a>
            <a href="/calendar" className="text-white hover:text-lukhanyo-accent transition-colors">Calendar</a>
          </nav>

          {/* Login Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="outline" className="border-lukhanyo-accent text-lukhanyo-accent hover:bg-lukhanyo-accent hover:text-lukhanyo-primary" style={{ borderColor: 'var(--lukhanyo-accent, #FFD700)', color: 'var(--lukhanyo-accent, #FFD700)' }}>
              Help
            </Button>
            <Button 
              variant="primary" 
              className="bg-lukhanyo-accent text-lukhanyo-primary hover:bg-yellow-500" 
              style={{ backgroundColor: 'var(--lukhanyo-accent, #FFD700)', color: 'var(--lukhanyo-primary, #0A2540)' }}
              onClick={() => {
                const loginSection = document.getElementById('community-login-portal');
                if (loginSection) {
                  loginSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Login
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden w-8 h-8 flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-opacity-20" style={{ borderColor: 'var(--lukhanyo-accent, #FFD700)' }}>
            <nav className="space-y-4">
              <a href="/" className="block text-white hover:text-lukhanyo-accent transition-colors duration-200 font-medium py-2">
                Home
              </a>
              
              {/* Mobile Portal Links */}
              <div className="space-y-2">
                <p className="text-lukhanyo-accent font-medium text-sm">Portals</p>
                {portalLinks.map((portal) => (
                  <a
                    key={portal.href}
                    href={portal.href}
                    className="block text-white hover:text-lukhanyo-accent transition-colors duration-200 font-medium py-2 pl-4"
                  >
                    <i className={`${portal.icon} mr-2`}></i>{portal.label}
                  </a>
                ))}
              </div>

              {/* Mobile Hub Links */}
              <div className="space-y-2">
                <p className="text-lukhanyo-accent font-medium text-sm">Hubs</p>
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block text-white hover:text-lukhanyo-accent transition-colors duration-200 font-medium py-2 pl-4"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="pt-4 space-y-3">
                <Button variant="outline" className="w-full border-lukhanyo-accent text-lukhanyo-accent">
                  Help
                </Button>
                <Button 
                  variant="primary" 
                  className="w-full bg-lukhanyo-accent text-lukhanyo-primary"
                  onClick={() => {
                    setIsMenuOpen(false);
                    const loginSection = document.getElementById('community-login-portal');
                    if (loginSection) {
                      loginSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Login
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
