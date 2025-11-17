
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

export default function PortalsSection() {
  const portals = [
    {
      title: 'Student Portal',
      description: 'Access your classes, assignments, grades, and resources all in one place.',
      features: ['Class Dashboard', 'Assignment Tracker', 'Grade Portal', 'Digital Library', 'Study Groups'],
      icon: 'ri-user-line',
      color: 'bg-gradient-to-br from-blue-500 to-sky-600',
      link: '/student-portal',
      image: 'https://readdy.ai/api/search-image?query=Student%20using%20digital%20tablet%20for%20online%20learning%2C%20modern%20educational%20technology%20interface%2C%20bright%20study%20environment%2C%20focused%20student%20engagement%2C%20clean%20and%20organized%20digital%20workspace%2C%20contemporary%20learning%20tools&width=400&height=250&seq=student-portal&orientation=landscape'
    },
    {
      title: 'Teacher Portal',
      description: 'Streamline your teaching with powerful tools for class management and student engagement.',
      features: ['Class Management', 'Lesson Planning', 'Grade Book', 'Parent Communication', 'Analytics Dashboard'],
      icon: 'ri-presentation-line',
      color: 'bg-gradient-to-br from-emerald-500 to-green-600',
      link: '/teacher-portal',
      image: 'https://readdy.ai/api/search-image?query=Teacher%20using%20interactive%20whiteboard%20and%20digital%20tools%20in%20modern%20classroom%2C%20educational%20technology%20integration%2C%20professional%20teaching%20environment%2C%20organized%20classroom%20setting%2C%20contemporary%20educational%20methods&width=400&height=250&seq=teacher-portal&orientation=landscape'
    },
    {
      title: 'Parent Portal',
      description: 'Stay connected with your child\'s academic progress and school activities.',
      features: ['Student Progress', 'Fee Payments', 'School Communications', 'Event Calendar', 'Teacher Meetings'],
      icon: 'ri-parent-line',
      color: 'bg-gradient-to-br from-purple-500 to-violet-600',
      link: '/parent-portal',
      image: 'https://readdy.ai/api/search-image?query=Parent%20reviewing%20child%20academic%20progress%20on%20laptop%20computer%2C%20family%20home%20environment%2C%20educational%20monitoring%20dashboard%2C%20caring%20parent%20engagement%2C%20modern%20family%20technology%20use&width=400&height=250&seq=parent-portal&orientation=landscape'
    },
    {
      title: 'Admin Portal',
      description: 'Comprehensive school management tools for administrators and staff.',
      features: ['User Management', 'School Analytics', 'Event Calendar', 'Content Management', 'Reporting Tools'],
      icon: 'ri-settings-3-line',
      color: 'bg-gradient-to-br from-orange-500 to-red-600',
      link: '/admin-portal',
      image: 'https://readdy.ai/api/search-image?query=School%20administrator%20working%20with%20data%20analytics%20dashboard%20on%20computer%2C%20professional%20office%20environment%2C%20educational%20management%20software%20interface%2C%20organized%20administrative%20workspace%2C%20modern%20school%20administration&width=400&height=250&seq=admin-portal&orientation=landscape'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Powerful Portals for Everyone
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tailored experiences for students, teachers, parents, and administrators with role-based access and intuitive interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {portals.map((portal, index) => (
            <Card key={portal.title} hover className="overflow-hidden group">
              {/* Header with gradient */}
              <div className={`${portal.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                    <i className={`${portal.icon} text-3xl text-white`}></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{portal.title}</h3>
                  <p className="text-white/90">{portal.description}</p>
                </div>
              </div>

              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={portal.image}
                  alt={portal.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Features */}
              <div className="p-6 space-y-4">
                <div className="space-y-3">
                  {portal.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <a href={portal.link}>
                  <Button variant="primary" className="w-full mt-6">
                    <i className="ri-login-box-line mr-2"></i>
                    Access Portal
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
