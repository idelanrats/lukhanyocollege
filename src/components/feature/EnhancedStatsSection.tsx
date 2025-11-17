import { useState, useEffect } from 'react';

export default function EnhancedStatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    teachers: 0,
    passRate: 0,
    years: 0
  });

  const finalStats = {
    students: 1247,
    teachers: 89,
    passRate: 96,
    years: 28
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('stats-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setAnimatedStats({
          students: Math.floor(finalStats.students * progress),
          teachers: Math.floor(finalStats.teachers * progress),
          passRate: Math.floor(finalStats.passRate * progress),
          years: Math.floor(finalStats.years * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setAnimatedStats(finalStats);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const stats = [
    {
      icon: 'ri-user-line',
      value: animatedStats.students,
      suffix: '+',
      label: 'Active Students',
      description: 'From Grade R to Grade 12',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'ri-presentation-line',
      value: animatedStats.teachers,
      suffix: '+',
      label: 'Expert Educators',
      description: 'Qualified & experienced',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: 'ri-trophy-line',
      value: animatedStats.passRate,
      suffix: '%',
      label: 'Pass Rate',
      description: 'Matric success rate',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: 'ri-time-line',
      value: animatedStats.years,
      suffix: '+',
      label: 'Years Excellence',
      description: 'Serving our community',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const achievements = [
    {
      icon: 'ri-medal-line',
      title: 'Provincial Recognition',
      description: 'Top 10 performing schools in Gauteng Province',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'CAPS Accredited',
      description: 'Fully compliant with National Curriculum standards',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'ri-star-line',
      title: 'Excellence Awards',
      description: 'Multiple awards for academic and sporting achievements',
      color: 'from-yellow-400 to-amber-500'
    }
  ];

  return (
    <section id="stats-section" className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'0.1\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'2\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Excellence in <span className="text-lukhanyo-accent">Numbers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to educational excellence is reflected in our achievements and the success of our learning community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${stat.icon} text-2xl text-white`}></i>
              </div>

              {/* Stats */}
              <div className="relative z-10">
                <div className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                  {stat.value.toLocaleString()}{stat.suffix}
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {stat.label}
                </h3>
                <p className="text-gray-500">
                  {stat.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>

        {/* Achievement Badges */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="group relative text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
              
              <div className={`w-20 h-20 bg-gradient-to-br ${achievement.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${achievement.icon} text-3xl text-white`}></i>
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">{achievement.title}</h4>
              <p className="text-gray-600">{achievement.description}</p>
              
              {/* Hover Effect */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${achievement.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
