
import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  const events = [
    {
      id: 1,
      title: 'Spring Concert',
      date: '2024-04-05',
      time: '7:00 PM',
      location: 'Main Auditorium',
      type: 'event',
      color: 'bg-sky-500'
    },
    {
      id: 2,
      title: 'Parent-Teacher Conference',
      date: '2024-04-08',
      time: '3:00 PM - 6:00 PM',
      location: 'Classrooms',
      type: 'meeting',
      color: 'bg-emerald-500'
    },
    {
      id: 3,
      title: 'Science Fair',
      date: '2024-04-12',
      time: '9:00 AM - 3:00 PM',
      location: 'Gymnasium',
      type: 'academic',
      color: 'bg-purple-500'
    },
    {
      id: 4,
      title: 'Field Day',
      date: '2024-04-25',
      time: '10:00 AM - 2:00 PM',
      location: 'Athletic Field',
      type: 'sports',
      color: 'bg-orange-500'
    },
    {
      id: 5,
      title: 'Art Exhibition Opening',
      date: '2024-04-18',
      time: '6:00 PM',
      location: 'Art Gallery',
      type: 'event',
      color: 'bg-pink-500'
    }
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const days = getDaysInMonth(currentDate);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-900 to-sky-900 text-white py-16">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                School Calendar
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Stay up to date with all school events, important dates, and activities at Springbok Academy.
              </p>
            </div>
          </div>
        </section>

        {/* Calendar Controls */}
        <section className="py-8 bg-white border-b">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => navigateMonth('prev')}
                  className="border-gray-300"
                >
                  <i className="ri-arrow-left-line"></i>
                </Button>
                <h2 className="text-2xl font-bold text-gray-900">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <Button
                  variant="outline"
                  onClick={() => navigateMonth('next')}
                  className="border-gray-300"
                >
                  <i className="ri-arrow-right-line"></i>
                </Button>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'month' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('month')}
                >
                  Month
                </Button>
                <Button
                  variant={viewMode === 'week' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('week')}
                >
                  Week
                </Button>
                <Button
                  variant={viewMode === 'day' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('day')}
                >
                  Day
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Calendar Grid */}
        <section className="py-8">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Calendar */}
              <div className="lg:col-span-3">
                <Card className="p-6">
                  {/* Day Headers */}
                  <div className="grid grid-cols-7 gap-1 mb-4">
                    {dayNames.map(day => (
                      <div key={day} className="p-3 text-center font-semibold text-gray-600 bg-gray-50 rounded">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar Days */}
                  <div className="grid grid-cols-7 gap-1">
                    {days.map((day, index) => {
                      if (!day) {
                        return <div key={index} className="p-3 h-24"></div>;
                      }

                      const dayEvents = getEventsForDate(day);
                      const isToday = day.toDateString() === new Date().toDateString();
                      const isSelected = selectedDate?.toDateString() === day.toDateString();

                      return (
                        <div
                          key={day.toISOString()}
                          className={`p-2 h-24 border rounded cursor-pointer transition-colors hover:bg-gray-50 ${
                            isToday ? 'bg-sky-100 border-sky-300' : 'border-gray-200'
                          } ${isSelected ? 'ring-2 ring-sky-500' : ''}`}
                          onClick={() => setSelectedDate(day)}
                        >
                          <div className={`text-sm font-medium mb-1 ${
                            isToday ? 'text-sky-600' : 'text-gray-900'
                          }`}>
                            {day.getDate()}
                          </div>
                          <div className="space-y-1">
                            {dayEvents.slice(0, 2).map(event => (
                              <div
                                key={event.id}
                                className={`text-xs px-1 py-0.5 rounded text-white truncate ${event.color}`}
                              >
                                {event.title}
                              </div>
                            ))}
                            {dayEvents.length > 2 && (
                              <div className="text-xs text-gray-500">
                                +{dayEvents.length - 2} more
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>

              {/* Event Details Sidebar */}
              <div className="space-y-6">
                {/* Quick Add Event */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Add Event</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Event title"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                    <input
                      type="time"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                    <Button variant="primary" className="w-full">
                      <i className="ri-add-line mr-2"></i>
                      Add Event
                    </Button>
                  </div>
                </Card>

                {/* Upcoming Events */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Upcoming Events</h3>
                  <div className="space-y-3">
                    {events.slice(0, 4).map(event => (
                      <div key={event.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-3 h-3 rounded-full mt-1 ${event.color}`}></div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">{event.title}</h4>
                          <div className="text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <i className="ri-calendar-line text-xs"></i>
                              <span>{new Date(event.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <i className="ri-time-line text-xs"></i>
                              <span>{event.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Events
                  </Button>
                </Card>

                {/* Event Categories */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Event Categories</h3>
                  <div className="space-y-2">
                    {[
                      { name: 'Academic', color: 'bg-purple-500', count: 8 },
                      { name: 'Sports', color: 'bg-orange-500', count: 5 },
                      { name: 'Events', color: 'bg-sky-500', count: 12 },
                      { name: 'Meetings', color: 'bg-emerald-500', count: 3 },
                      { name: 'Arts', color: 'bg-pink-500', count: 4 }
                    ].map(category => (
                      <div key={category.name} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                          <span className="text-gray-700">{category.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">{category.count}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
