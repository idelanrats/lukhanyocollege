
import { useState, useEffect } from 'react';

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: "Nomsa Mthembu",
      role: "Parent - Grade 11 Student",
      image: "https://readdy.ai/api/search-image?query=Professional%20South%20African%20woman%20parent%20smiling%20warmly%20in%20business%20casual%20attire%20with%20natural%20lighting%20showing%20confidence%20and%20satisfaction%20representing%20successful%20parent%20testimonial%20for%20school%20website&width=400&height=400&seq=parent-1&orientation=squarish",
      quote: "Lukhanyo College has transformed my daughter's academic journey. The teachers are dedicated, and the CAPS curriculum preparation is exceptional. She's now confident about her matric year.",
      rating: 5
    },
    {
      name: "Dr. Thabo Molefe",
      role: "Former Student, Now Medical Doctor",
      image: "https://readdy.ai/api/search-image?query=Young%20professional%20South%20African%20male%20doctor%20in%20white%20coat%20smiling%20confidently%20in%20medical%20setting%20representing%20successful%20alumni%20graduate%20from%20quality%20education%20background&width=400&height=400&seq=alumni-1&orientation=squarish",
      quote: "The foundation I received at Lukhanyo College was instrumental in my success. The quality education and Ubuntu values shaped me into who I am today. Forever grateful!",
      rating: 5
    },
    {
      name: "Mrs. Sarah Johnson",
      role: "Grade 7 Mathematics Teacher",
      image: "https://readdy.ai/api/search-image?query=Professional%20female%20teacher%20in%20classroom%20setting%20with%20warm%20smile%20holding%20books%20representing%20dedicated%20educator%20in%20South%20African%20school%20environment%20with%20natural%20lighting&width=400&height=400&seq=teacher-1&orientation=squarish",
      quote: "Teaching at Lukhanyo College is incredibly rewarding. The supportive environment allows both students and teachers to excel. Our resources and facilities are world-class.",
      rating: 5
    },
    {
      name: "Sipho Ndlovu",
      role: "Grade 12 Student, Head Boy",
      image: "https://readdy.ai/api/search-image?query=Confident%20South%20African%20male%20student%20in%20school%20uniform%20smiling%20proudly%20in%20school%20setting%20representing%20successful%20student%20leader%20with%20academic%20achievement%20and%20leadership%20qualities&width=400&height=400&seq=student-1&orientation=squarish",
      quote: "Being Head Boy at Lukhanyo College has been an honor. The school doesn't just focus on academics but develops our leadership skills and character. I'm ready for university!",
      rating: 5
    },
    {
      name: "Lerato Khumalo",
      role: "Parent - Grade 5 & Grade 9 Students",
      image: "https://readdy.ai/api/search-image?query=Elegant%20South%20African%20mother%20with%20warm%20expression%20in%20professional%20attire%20representing%20satisfied%20parent%20with%20multiple%20children%20at%20quality%20school%20showing%20trust%20and%20satisfaction&width=400&height=400&seq=parent-2&orientation=squarish",
      quote: "With two children at Lukhanyo College, I can confidently say this school provides exceptional education. The individual attention each child receives is remarkable.",
      rating: 5
    }
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-lukhanyo-primary to-blue-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-lukhanyo-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-yellow-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="text-lukhanyo-accent">Community</span> Says
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Hear from parents, students, teachers, and alumni about their Lukhanyo College experience.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 bg-lukhanyo-accent rounded-full flex items-center justify-center">
              <i className="ri-double-quotes-l text-2xl text-lukhanyo-primary"></i>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Testimonial Content */}
              <div className="md:col-span-2">
                <div className="mb-6">
                  {/* Star Rating */}
                  <div className="flex space-x-1 mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <i key={i} className="ri-star-fill text-lukhanyo-accent text-xl"></i>
                    ))}
                  </div>
                  
                  <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6 italic">
                    "{testimonials[currentTestimonial].quote}"
                  </blockquote>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-1">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-lukhanyo-primary font-medium">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>

              {/* Profile Image */}
              <div className="flex justify-center md:justify-end">
                <div className="relative">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-xl border-4 border-lukhanyo-accent"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                    <i className="ri-check-line text-white text-sm"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center mt-8 space-x-6">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              <i className="ri-arrow-left-line text-xl"></i>
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentTestimonial === index 
                      ? 'bg-lukhanyo-accent scale-125' 
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                  onMouseEnter={() => setIsAutoPlaying(false)}
                  onMouseLeave={() => setIsAutoPlaying(true)}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              <i className="ri-arrow-right-line text-xl"></i>
            </button>
          </div>

          {/* Auto-play Indicator */}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-white/70 hover:text-white transition-colors text-sm flex items-center justify-center space-x-2 mx-auto"
            >
              <i className={`ri-${isAutoPlaying ? 'pause' : 'play'}-line`}></i>
              <span>{isAutoPlaying ? 'Pause' : 'Play'} Auto-rotation</span>
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="text-white">
            <div className="text-3xl font-bold text-lukhanyo-accent mb-2">4.9/5</div>
            <div className="text-sm opacity-80">Parent Satisfaction</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-lukhanyo-accent mb-2">98%</div>
            <div className="text-sm opacity-80">Would Recommend</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-lukhanyo-accent mb-2">500+</div>
            <div className="text-sm opacity-80">Happy Families</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-lukhanyo-accent mb-2">15+</div>
            <div className="text-sm opacity-80">Years Trust</div>
          </div>
        </div>
      </div>
    </section>
  );
}
