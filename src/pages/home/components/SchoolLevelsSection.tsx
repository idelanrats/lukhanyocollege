
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

export default function SchoolLevelsSection() {
  const levels = [
    {
      title: 'Primary School',
      subtitle: 'Grades K-5',
      description: 'Building strong foundations with play-based learning, creativity, and essential skills development.',
      image: 'https://readdy.ai/api/search-image?query=Happy%20young%20children%20in%20primary%20school%20classroom%2C%20colorful%20learning%20environment%2C%20kids%20aged%205-10%20playing%20and%20learning%20together%2C%20bright%20educational%20setting%20with%20books%20and%20learning%20materials%2C%20joyful%20atmosphere%2C%20natural%20lighting&width=400&height=300&seq=primary-school&orientation=landscape',
      features: ['Interactive Learning', 'Creative Arts', 'STEM Basics', 'Character Building'],
      color: 'from-pink-400 to-purple-500',
      icon: 'ri-palette-line'
    },
    {
      title: 'Middle School',
      subtitle: 'Grades 6-8',
      description: 'Nurturing growth through exploration, critical thinking, and preparing for academic challenges.',
      image: 'https://readdy.ai/api/search-image?query=Middle%20school%20students%20aged%2011-14%20in%20modern%20classroom%2C%20collaborative%20learning%20environment%2C%20students%20working%20on%20projects%20together%2C%20contemporary%20educational%20setting%2C%20engaged%20learning%20atmosphere&width=400&height=300&seq=middle-school&orientation=landscape',
      features: ['Project-Based Learning', 'Leadership Skills', 'Technology Integration', 'Social Development'],
      color: 'from-blue-400 to-cyan-500',
      icon: 'ri-lightbulb-line'
    },
    {
      title: 'High School',
      subtitle: 'Grades 9-12',
      description: 'Preparing for the future with advanced academics, college prep, and career readiness programs.',
      image: 'https://readdy.ai/api/search-image?query=High%20school%20students%20aged%2015-18%20in%20advanced%20classroom%20setting%2C%20focused%20on%20academic%20work%2C%20college%20preparation%20environment%2C%20modern%20educational%20technology%2C%20serious%20learning%20atmosphere%2C%20bright%20and%20professional&width=400&height=300&seq=high-school&orientation=landscape',
      features: ['Advanced Placement', 'College Counseling', 'Career Preparation', 'Leadership Programs'],
      color: 'from-green-400 to-emerald-500',
      icon: 'ri-graduation-cap-line'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Excellence at Every Level
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From kindergarten through graduation, we provide comprehensive education tailored to each developmental stage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {levels.map((level, index) => (
            <Card key={level.title} hover className="overflow-hidden group">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={level.image}
                  alt={level.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${level.color} opacity-80`}></div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <i className={`${level.icon} text-2xl text-white`}></i>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{level.title}</h3>
                  <p className="text-sky-600 font-semibold">{level.subtitle}</p>
                </div>
                
                <p className="text-gray-600 leading-relaxed">{level.description}</p>

                {/* Features */}
                <div className="space-y-2">
                  {level.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <i className="ri-check-line text-sky-500"></i>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-6 border-sky-500 text-sky-600 hover:bg-sky-500 hover:text-white">
                  Learn More
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
