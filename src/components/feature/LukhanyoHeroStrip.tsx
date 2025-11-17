
import { useState, useEffect } from 'react';

export default function LukhanyoHeroStrip() {
  const [isAnimated, setIsAnimated] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Excellence in Education",
      subtitle: "Empowering minds from Grade R to Grade 12",
      description: "Join South Africa's premier educational institution where tradition meets innovation"
    },
    {
      title: "CAPS Curriculum Excellence", 
      subtitle: "Comprehensive Academic Programme",
      description: "Fully accredited curriculum preparing students for university and career success"
    },
    {
      title: "Community & Character",
      subtitle: "Building tomorrow's leaders",
      description: "Fostering Ubuntu values and academic excellence in the heart of Johannesburg"
    }
  ];

  useEffect(() => {
    setIsAnimated(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToPortal = () => {
    const portalElement = document.getElementById('community-login-portal');
    if (portalElement) {
      portalElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[80vh] bg-gradient-to-br from-lukhanyo-primary via-blue-900 to-lukhanyo-primary overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=Modern%20South%20African%20school%20campus%20with%20students%20walking%20between%20contemporary%20buildings%20under%20bright%20blue%20sky%20with%20jacaranda%20trees%20and%20clean%20pathways%20showcasing%20educational%20excellence%20and%20academic%20achievement%20in%20Johannesburg%20setting&width=1920&height=1080&seq=hero-bg-1&orientation=landscape')] bg-cover bg-center opacity-15"></div>
      
      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-lukhanyo-accent/30 rounded-full animate-pulse`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[60vh]">
          {/* Left Content */}
          <div className={`text-white transition-all duration-1000 ${isAnimated ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="mb-6">
              <h1 className="text-6xl md:text-7xl font-bold mb-4 text-white drop-shadow-2xl">
                Lukhanyo College
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-lukhanyo-accent to-yellow-300 mb-6"></div>
              <p className="text-2xl text-lukhanyo-accent font-medium mb-2 drop-shadow-lg">
                "Igniting the Future of South Africa"
              </p>
              <p className="text-lg text-gray-100 italic drop-shadow-md">
                isiXhosa: "Light" - Illuminating minds, inspiring futures
              </p>
            </div>

            {/* Dynamic Content Slider */}
            <div className="mb-8 h-32">
              <div className="transition-all duration-500 ease-in-out">
                <h3 className="text-3xl font-bold mb-3 text-lukhanyo-accent drop-shadow-lg">
                  {heroSlides[currentSlide].title}
                </h3>
                <p className="text-xl mb-2 font-medium text-white drop-shadow-md">
                  {heroSlides[currentSlide].subtitle}
                </p>
                <p className="text-gray-100 drop-shadow-md">
                  {heroSlides[currentSlide].description}
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={scrollToPortal}
                className="group bg-lukhanyo-accent text-lukhanyo-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer flex items-center justify-center"
              >
                <i className="ri-login-box-line mr-3 text-xl group-hover:rotate-12 transition-transform"></i>
                Community Portal
                <i className="ri-arrow-right-line ml-3 group-hover:translate-x-1 transition-transform"></i>
              </button>
              
              <button className="border-2 border-lukhanyo-accent text-lukhanyo-accent px-8 py-4 rounded-xl font-bold text-lg hover:bg-lukhanyo-accent hover:text-lukhanyo-primary transition-all duration-300 whitespace-nowrap cursor-pointer">
                <i className="ri-play-circle-line mr-3"></i>
                Virtual Tour
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-lukhanyo-accent drop-shadow-lg">1200+</div>
                <div className="text-sm text-gray-100 drop-shadow-md">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-lukhanyo-accent drop-shadow-lg">95%</div>
                <div className="text-sm text-gray-100 drop-shadow-md">Pass Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-lukhanyo-accent drop-shadow-lg">25+</div>
                <div className="text-sm text-gray-100 drop-shadow-md">Years Excellence</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className={`relative transition-all duration-1000 delay-300 ${isAnimated ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://readdy.ai/api/search-image?query=Diverse%20group%20of%20South%20African%20students%20in%20school%20uniforms%20smiling%20and%20holding%20books%20in%20modern%20classroom%20with%20natural%20lighting%20showing%20academic%20success%20and%20educational%20excellence%20in%20contemporary%20learning%20environment&width=600&height=800&seq=students-1&orientation=portrait"
                  alt="Lukhanyo College Students"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lukhanyo-primary/50 to-transparent"></div>
              </div>

              {/* Floating Achievement Cards */}
              <div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl animate-bounce">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <i className="ri-trophy-line text-white text-xl"></i>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">Top 10</div>
                    <div className="text-sm text-gray-600">Provincial Ranking</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-lukhanyo-accent rounded-2xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-lukhanyo-primary rounded-full flex items-center justify-center">
                    <i className="ri-graduation-cap-line text-lukhanyo-accent text-xl"></i>
                  </div>
                  <div>
                    <div className="font-bold text-lukhanyo-primary">CAPS</div>
                    <div className="text-sm text-lukhanyo-primary/80">Accredited</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-lukhanyo-accent scale-125' : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* South African Flag Accent */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-green-600 via-lukhanyo-accent via-red-600 via-blue-600 to-orange-500 opacity-60"></div>
    </section>
  );
}