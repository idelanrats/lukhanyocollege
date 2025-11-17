import { useState } from 'react';

export default function NewsEventsSection() {
  const [activeTab, setActiveTab] = useState('news');

  const newsItems = [
    {
      id: 1,
      title: "Lukhanyo College Achieves Top 5 Provincial Ranking",
      excerpt: "Our school has been recognized among the top 5 performing schools in Gauteng Province for academic excellence and student development.",
      date: "2024-01-15",
      category: "Achievement",
      image: "https://readdy.ai/api/search-image?query=South%20African%20school%20students%20celebrating%20academic%20achievement%20with%20certificates%20and%20trophies%20in%20modern%20school%20hall%20with%20bright%20lighting%20showing%20success%20and%20excellence%20in%20education&width=600&height=400&seq=news-1&orientation=landscape",
      featured: true
    },
    {
      id: 2,
      title: "New STEM Laboratory Opens at Lukhanyo College",
      excerpt: "State-of-the-art Science, Technology, Engineering and Mathematics laboratory now available for Grade 10-12 students.",
      date: "2024-01-10",
      category: "Facilities",
      image: "https://readdy.ai/api/search-image?query=Modern%20school%20science%20laboratory%20with%20advanced%20equipment%20microscopes%20and%20technology%20setup%20for%20STEM%20education%20with%20bright%20clean%20environment%20and%20safety%20equipment&width=600&height=400&seq=news-2&orientation=landscape",
      featured: false
    },
    {
      id: 3,
      title: "Matric Class of 2023 Achieves 96% Pass Rate",
      excerpt: "Congratulations to our Grade 12 class for achieving an outstanding 96% pass rate with 78% achieving Bachelor's degree admission.",
      date: "2024-01-05",
      category: "Academic",
      image: "https://readdy.ai/api/search-image?query=Happy%20South%20African%20matric%20students%20in%20graduation%20caps%20celebrating%20exam%20results%20with%20families%20in%20school%20courtyard%20showing%20joy%20and%20academic%20success%20achievement&width=600&height=400&seq=news-3&orientation=landscape",
      featured: false
    }
  ];

  const events = [
    {
      id: 1,
      title: "Open Day 2024",
      description: "Join us for our annual Open Day to explore our facilities, meet our teachers, and learn about our Grade R-12 programs.",
      date: "2024-02-10",
      time: "09:00 - 15:00",
      location: "Main Campus",
      category: "Admissions",
      featured: true
    },
    {
      id: 2,
      title: "Inter-School Rugby Tournament",
      description: "Lukhanyo College hosts the annual Gauteng Schools Rugby Championship with 16 participating schools.",
      date: "2024-02-17",
      time: "08:00 - 17:00",
      location: "Sports Complex",
      category: "Sports",
      featured: false
    },
    {
      id: 3,
      title: "Parent-Teacher Conference",
      description: "Quarterly academic progress meetings for all grade levels. Book your appointment online.",
      date: "2024-02-24",
      time: "14:00 - 18:00",
      location: "Various Classrooms",
      category: "Academic",
      featured: false
    },
    {
      id: 4,
      title: "Science Fair 2024",
      description: "Annual science exhibition showcasing innovative projects from our Grade 8-12 students.",
      date: "2024-03-02",
      time: "10:00 - 16:00",
      location: "STEM Laboratory",
      category: "Academic",
      featured: false
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-ZA', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Latest <span className="text-lukhanyo-accent">News</span> & <span className="text-lukhanyo-primary">Events</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest happenings at Lukhanyo College and upcoming events in our vibrant school community.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            <button
              onClick={() => setActiveTab('news')}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'news'
                  ? 'bg-lukhanyo-primary text-white shadow-lg'
                  : 'text-gray-600 hover:text-lukhanyo-primary'
              }`}
            >
              <i className="ri-newspaper-line mr-2"></i>
              Latest News
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'events'
                  ? 'bg-lukhanyo-primary text-white shadow-lg'
                  : 'text-gray-600 hover:text-lukhanyo-primary'
              }`}
            >
              <i className="ri-calendar-event-line mr-2"></i>
              Upcoming Events
            </button>
          </div>
        </div>

        {/* News Tab */}
        {activeTab === 'news' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Featured News */}
            <div className="lg:col-span-2">
              {newsItems.filter(item => item.featured).map((item) => (
                <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group">
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-lukhanyo-accent text-lukhanyo-primary px-4 py-2 rounded-full text-sm font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-lukhanyo-primary font-medium">
                        <i className="ri-calendar-line mr-2"></i>
                        {formatDate(item.date)}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-lukhanyo-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {item.excerpt}
                    </p>
                    <button className="bg-lukhanyo-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors duration-300 group-hover:scale-105 transform">
                      Read More
                      <i className="ri-arrow-right-line ml-2"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* News List */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Recent Updates</h3>
              {newsItems.filter(item => !item.featured).map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <div className="flex space-x-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded-xl object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="flex-1">
                      <span className="text-lukhanyo-accent text-sm font-semibold">
                        {item.category}
                      </span>
                      <h4 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-lukhanyo-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                        {item.excerpt}
                      </p>
                      <span className="text-gray-500 text-xs">
                        <i className="ri-time-line mr-1"></i>
                        {formatDate(item.date)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div
                key={event.id}
                className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  event.featured ? 'lg:col-span-2 bg-gradient-to-br from-lukhanyo-primary to-blue-800 text-white' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    event.featured 
                      ? 'bg-lukhanyo-accent text-lukhanyo-primary' 
                      : 'bg-lukhanyo-accent/10 text-lukhanyo-accent'
                  }`}>
                    {event.category}
                  </span>
                  {event.featured && (
                    <span className="bg-yellow-400 text-lukhanyo-primary px-3 py-1 rounded-full text-xs font-bold">
                      FEATURED
                    </span>
                  )}
                </div>

                <h3 className={`text-2xl font-bold mb-4 ${
                  event.featured ? 'text-white' : 'text-gray-800'
                }`}>
                  {event.title}
                </h3>

                <p className={`mb-6 leading-relaxed ${
                  event.featured ? 'text-gray-200' : 'text-gray-600'
                }`}>
                  {event.description}
                </p>

                <div className="space-y-3 mb-6">
                  <div className={`flex items-center space-x-3 ${
                    event.featured ? 'text-lukhanyo-accent' : 'text-lukhanyo-primary'
                  }`}>
                    <i className="ri-calendar-line"></i>
                    <span className="font-medium">{formatDate(event.date)}</span>
                  </div>
                  <div className={`flex items-center space-x-3 ${
                    event.featured ? 'text-lukhanyo-accent' : 'text-lukhanyo-primary'
                  }`}>
                    <i className="ri-time-line"></i>
                    <span className="font-medium">{event.time}</span>
                  </div>
                  <div className={`flex items-center space-x-3 ${
                    event.featured ? 'text-lukhanyo-accent' : 'text-lukhanyo-primary'
                  }`}>
                    <i className="ri-map-pin-line"></i>
                    <span className="font-medium">{event.location}</span>
                  </div>
                </div>

                <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 transform ${
                  event.featured
                    ? 'bg-lukhanyo-accent text-lukhanyo-primary hover:bg-yellow-400'
                    : 'bg-lukhanyo-primary text-white hover:bg-blue-800'
                }`}>
                  <i className="ri-calendar-check-line mr-2"></i>
                  Add to Calendar
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-lukhanyo-primary to-blue-800 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          {/* Dark overlay for better text contrast */}
          <div className="absolute inset-0 bg-black/20"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4 text-white drop-shadow-lg">Stay Connected</h3>
            <p className="text-xl mb-8 text-gray-100 drop-shadow-md">
              Subscribe to our newsletter for the latest updates, events, and important announcements.
            </p>
            <div className="max-w-md mx-auto flex space-x-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl text-gray-800 focus:outline-none focus:ring-4 focus:ring-lukhanyo-accent/50"
              />
              <button className="bg-lukhanyo-accent text-lukhanyo-primary px-8 py-4 rounded-xl font-semibold hover:bg-yellow-400 transition-colors duration-300 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
