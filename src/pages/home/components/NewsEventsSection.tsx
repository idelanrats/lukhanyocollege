
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

export default function NewsEventsSection() {
  const news = [
    {
      title: 'Science Fair Winners Announced',
      date: 'March 15, 2024',
      category: 'Academic Achievement',
      excerpt: 'Congratulations to our outstanding students who showcased innovative projects at the annual science fair.',
      image: 'https://readdy.ai/api/search-image?query=Students%20presenting%20science%20fair%20projects%2C%20colorful%20display%20boards%20with%20experiments%2C%20young%20scientists%20explaining%20their%20work%2C%20educational%20exhibition%20setting%2C%20proud%20students%20with%20awards%20and%20ribbons&width=300&height=200&seq=science-fair&orientation=landscape',
      featured: true
    },
    {
      title: 'Spring Sports Season Begins',
      date: 'March 12, 2024',
      category: 'Sports',
      excerpt: 'Join us in supporting our Springbok teams as they compete in soccer, track, and tennis this season.',
      image: 'https://readdy.ai/api/search-image?query=School%20sports%20teams%20in%20action%2C%20students%20playing%20soccer%20and%20running%20track%2C%20athletic%20field%20with%20school%20colors%20navy%20blue%20and%20sky%20blue%2C%20energetic%20sports%20activities%2C%20team%20spirit%20and%20competition&width=300&height=200&seq=spring-sports&orientation=landscape'
    },
    {
      title: 'Parent-Teacher Conference Week',
      date: 'March 18-22, 2024',
      category: 'School Events',
      excerpt: 'Schedule your meetings to discuss your child\'s progress and academic goals for the remainder of the year.',
      image: 'https://readdy.ai/api/search-image?query=Parent%20teacher%20conference%20meeting%20in%20modern%20classroom%2C%20professional%20discussion%20between%20parents%20and%20teacher%2C%20educational%20consultation%20setting%2C%20organized%20school%20meeting%20environment&width=300&height=200&seq=parent-conference&orientation=landscape'
    },
    {
      title: 'New STEM Lab Opening',
      date: 'March 10, 2024',
      category: 'Facilities',
      excerpt: 'Our state-of-the-art STEM laboratory is now open, featuring cutting-edge technology and equipment.',
      image: 'https://readdy.ai/api/search-image?query=Modern%20STEM%20laboratory%20in%20school%2C%20advanced%20scientific%20equipment%20and%20computers%2C%20bright%20and%20clean%20educational%20facility%2C%20students%20working%20with%20technology%2C%20contemporary%20learning%20environment&width=300&height=200&seq=stem-lab&orientation=landscape'
    }
  ];

  const upcomingEvents = [
    { title: 'Spring Concert', date: 'April 5', time: '7:00 PM', location: 'Main Auditorium' },
    { title: 'Career Day', date: 'April 12', time: '9:00 AM', location: 'Gymnasium' },
    { title: 'Art Exhibition', date: 'April 18', time: '6:00 PM', location: 'Art Gallery' },
    { title: 'Field Day', date: 'April 25', time: '10:00 AM', location: 'Athletic Field' }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            News & Events
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay connected with the latest happenings at Springbok Academy and upcoming events.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured News */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h3>
            <div className="space-y-6">
              {news.map((article, index) => (
                <Card key={article.title} hover className={`overflow-hidden ${index === 0 ? 'lg:flex' : ''}`}>
                  <div className={`${index === 0 ? 'lg:w-1/2' : ''} relative h-48 ${index === 0 ? 'lg:h-auto' : ''} overflow-hidden`}>
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-sky-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className={`p-6 ${index === 0 ? 'lg:w-1/2' : ''} space-y-3`}>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <i className="ri-calendar-line"></i>
                      <span>{article.date}</span>
                    </div>
                    <h4 className={`font-bold text-gray-900 ${index === 0 ? 'text-xl' : 'text-lg'}`}>
                      {article.title}
                    </h4>
                    <p className="text-gray-600">{article.excerpt}</p>
                    <Button variant="outline" size="sm" className="border-sky-500 text-sky-600">
                      Read More
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Events</h3>
            <Card className="p-6">
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={event.title} className={`pb-4 ${index < upcomingEvents.length - 1 ? 'border-b border-gray-200' : ''}`}>
                    <div className="flex items-start space-x-4">
                      <div className="bg-sky-500 text-white rounded-lg p-3 text-center min-w-[60px]">
                        <div className="text-sm font-bold">{event.date.split(' ')[1] || event.date}</div>
                        <div className="text-xs">{event.date.split(' ')[0]}</div>
                      </div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-gray-900">{event.title}</h5>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div className="flex items-center space-x-1">
                            <i className="ri-time-line text-xs"></i>
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <i className="ri-map-pin-line text-xs"></i>
                            <span>{event.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button variant="primary" className="w-full mt-6">
                <i className="ri-calendar-check-line mr-2"></i>
                View All Events
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
