
export default function AboutGovernanceSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Mission & Vision */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-lukhanyo-primary mb-6">
              About Lukhanyo College
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-lukhanyo-primary mb-4 flex items-center">
                  <i className="ri-eye-line text-lukhanyo-accent mr-3"></i>
                  Our Vision
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the leading educational institution in South Africa, nurturing globally competitive 
                  learners who are rooted in African values and equipped to contribute meaningfully to 
                  society and the economy.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-lukhanyo-primary mb-4 flex items-center">
                  <i className="ri-target-line text-lukhanyo-accent mr-3"></i>
                  Our Mission
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  To provide quality, holistic education that develops critical thinking, creativity, 
                  and character while celebrating our rich South African heritage and preparing 
                  learners for success in the 21st century.
                </p>
              </div>
            </div>
          </div>

          {/* Governance Section */}
          <div className="bg-lukhanyo-primary/5 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-lukhanyo-primary mb-8 text-center">
              School Governance & Community Leadership
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* SGB Section */}
              <div className="bg-white p-6 rounded-lg shadow-sm border border-lukhanyo-primary/10">
                <h4 className="text-xl font-semibold text-lukhanyo-primary mb-4 flex items-center">
                  <i className="ri-government-line text-lukhanyo-accent mr-3"></i>
                  School Governing Body (SGB)
                </h4>
                <p className="text-gray-700 mb-4">
                  Our SGB provides strategic oversight and ensures the school operates in accordance 
                  with the South African Schools Act and our educational mission.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <i className="ri-user-star-line text-lukhanyo-accent"></i>
                    <div>
                      <p className="font-medium text-lukhanyo-primary">Mr. Themba Nkosi</p>
                      <p className="text-sm text-gray-600">SGB Chairperson</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-mail-line text-lukhanyo-accent"></i>
                    <a href="mailto:sgb.chair@lukhanyo.school.za" className="text-lukhanyo-primary hover:text-lukhanyo-accent transition-colors">
                      sgb.chair@lukhanyo.school.za
                    </a>
                  </div>
                </div>
              </div>

              {/* PTA Section */}
              <div className="bg-white p-6 rounded-lg shadow-sm border border-lukhanyo-primary/10">
                <h4 className="text-xl font-semibold text-lukhanyo-primary mb-4 flex items-center">
                  <i className="ri-parent-line text-lukhanyo-accent mr-3"></i>
                  Parent-Teacher Committee (PTC)
                </h4>
                <p className="text-gray-700 mb-4">
                  Our PTC fosters strong partnerships between families and educators to support 
                  learner success and enhance our school community.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <i className="ri-user-heart-line text-lukhanyo-accent"></i>
                    <div>
                      <p className="font-medium text-lukhanyo-primary">Ms. Lerato Mokoena</p>
                      <p className="text-sm text-gray-600">PTC Chairperson</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-mail-line text-lukhanyo-accent"></i>
                    <a href="mailto:ptc.chair@lukhanyo.school.za" className="text-lukhanyo-primary hover:text-lukhanyo-accent transition-colors">
                      ptc.chair@lukhanyo.school.za
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
