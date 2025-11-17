
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-lukhanyo-accent rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--lukhanyo-accent, #FFD700)' }}>
                <i className="ri-graduation-cap-line text-xl text-lukhanyo-primary" style={{ color: 'var(--lukhanyo-primary, #0A2540)' }}></i>
              </div>
              <h3 className="text-lg font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
                Lukhanyo College
              </h3>
            </div>
            <p className="text-gray-400 mb-4">
              Igniting the Future of South Africa through excellence in education from Grade R to Grade 12.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 bg-lukhanyo-accent/20 rounded-full flex items-center justify-center hover:bg-lukhanyo-accent/30 transition-colors">
                <i className="ri-facebook-fill text-lukhanyo-accent" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}></i>
              </a>
              <a href="#" className="w-8 h-8 bg-lukhanyo-accent/20 rounded-full flex items-center justify-center hover:bg-lukhanyo-accent/30 transition-colors">
                <i className="ri-twitter-x-fill text-lukhanyo-accent" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}></i>
              </a>
              <a href="#" className="w-8 h-8 bg-lukhanyo-accent/20 rounded-full flex items-center justify-center hover:bg-lukhanyo-accent/30 transition-colors">
                <i className="ri-instagram-fill text-lukhanyo-accent" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}></i>
              </a>
              <a href="#" className="w-8 h-8 bg-lukhanyo-accent/20 rounded-full flex items-center justify-center hover:bg-lukhanyo-accent/30 transition-colors">
                <i className="ri-linkedin-fill text-lukhanyo-accent" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Grade Levels</h4>
            <ul className="space-y-2">
              <li><a href="/foundation" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">Foundation Phase (R-3)</a></li>
              <li><a href="/intermediate" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">Intermediate Phase (4-6)</a></li>
              <li><a href="/senior" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">Senior Phase (7-9)</a></li>
              <li><a href="/fet" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">FET Phase (10-12)</a></li>
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Portals</h4>
            <ul className="space-y-2">
              <li><a href="/student-hub" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">Student Hub</a></li>
              <li><a href="/teacher-hub" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">Teacher Hub</a></li>
              <li><a href="/admin-hub" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">Admin Hub</a></li>
              <li><a href="/resources" className="text-gray-400 hover:text-lukhanyo-accent transition-colors">Resources</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <i className="ri-map-pin-line text-lukhanyo-accent" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}></i>
                <span className="text-gray-400">14 Thabo Mbeki Street, Sandton, Johannesburg</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="ri-phone-line text-lukhanyo-accent" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}></i>
                <span className="text-gray-400">+27 11 555 0000</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="ri-mail-line text-lukhanyo-accent" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}></i>
                <span className="text-gray-400">office@lukhanyo.school.za</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center mt-8">
          <p className="text-gray-400">
            © 2024 Lukhanyo College. All rights reserved. | 
            <span className="text-lukhanyo-accent ml-1" style={{ color: 'var(--lukhanyo-accent, #FFD700)' }}>
              Created by Naledi Leshakhe
            </span>
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Privacy Policy | Terms of Service | Accessibility Statement
          </p>
        </div>
      </div>
    </footer>
  );
}
