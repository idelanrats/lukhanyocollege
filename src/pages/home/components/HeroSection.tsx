
import Button from '../../../components/base/Button';

export default function HeroSection() {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-sky-900 overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20school%20campus%20with%20students%20walking%20between%20buildings%2C%20bright%20blue%20sky%2C%20educational%20environment%20with%20trees%20and%20pathways%2C%20contemporary%20architecture%2C%20welcoming%20atmosphere%2C%20natural%20lighting%2C%20professional%20photography%20style%2C%20clean%20and%20inspiring%20educational%20setting&width=1920&height=1080&seq=hero-bg&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-navy-900/70"></div>
      
      {/* Floating elements for depth */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-sky-400/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-sky-300/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-white/10 rounded-full blur-lg animate-pulse delay-500"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Welcome to
                <span className="block text-sky-400" style={{ fontFamily: '"Pacifico", serif' }}>
                  Springbok Academy
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed">
                Where excellence meets innovation in K-12 education. Empowering students, supporting teachers, and streamlining administration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-sky-500 hover:bg-sky-600 shadow-2xl">
                <i className="ri-compass-3-line mr-2"></i>
                Explore Our School
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                <i className="ri-login-box-line mr-2"></i>
                Student Login
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-sky-400">1,200+</div>
                <div className="text-gray-300">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sky-400">85+</div>
                <div className="text-gray-300">Teachers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sky-400">15+</div>
                <div className="text-gray-300">Years Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <i className="ri-arrow-down-line text-2xl"></i>
      </div>
    </section>
  );
}
