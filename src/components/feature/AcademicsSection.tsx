
import { useState } from 'react';

export default function AcademicsSection() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const gradeCluster = [
    {
      title: "Foundation Phase",
      grades: "Grade R - 3",
      description: "Building strong foundations in literacy, numeracy, and life skills through play-based learning and structured activities.",
      subjects: ["English Home Language", "Afrikaans First Additional", "Mathematics", "Life Skills", "Creative Arts"],
      icon: "ri-seedling-line"
    },
    {
      title: "Intermediate Phase", 
      grades: "Grade 4 - 6",
      description: "Developing critical thinking and academic skills across core subjects with increased independence and responsibility.",
      subjects: ["English", "Afrikaans", "Mathematics", "Natural Sciences", "Social Sciences", "Technology", "Arts & Culture"],
      icon: "ri-plant-line"
    },
    {
      title: "Senior Phase",
      grades: "Grade 7 - 9", 
      description: "Preparing learners for FET phase with comprehensive subject choices and career guidance.",
      subjects: ["English", "Afrikaans", "isiXhosa", "Mathematics", "Natural Sciences", "Social Sciences", "Technology", "Economic Management Sciences"],
      icon: "ri-tree-line"
    },
    {
      title: "FET Phase",
      grades: "Grade 10 - 12",
      description: "Specialized learning pathways preparing learners for tertiary education and career success.",
      subjects: ["English", "Afrikaans", "Mathematics/Mathematical Literacy", "Physical Sciences", "Life Sciences", "History", "Geography", "Business Studies"],
      icon: "ri-graduation-cap-line"
    }
  ];

  const extracurriculars = [
    {
      name: "Rugby",
      coach: "Coach Sipho Mthembu",
      practice: "Tuesdays & Thursdays, 15:30-17:00",
      icon: "ri-football-line"
    },
    {
      name: "Netball", 
      coach: "Coach Nomsa Dlamini",
      practice: "Mondays & Wednesdays, 15:30-17:00",
      icon: "ri-basketball-line"
    },
    {
      name: "Cricket",
      coach: "Coach Mandla Radebe", 
      practice: "Fridays, 15:30-17:30 & Saturdays, 09:00-12:00",
      icon: "ri-ping-pong-line"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-lukhanyo-primary mb-6">
              Academic Excellence
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Lukhanyo College follows the <strong>Curriculum and Assessment Policy Statement (CAPS)</strong> 
              framework, ensuring comprehensive education from <strong>Grade R through Grade 12</strong>. 
              We also offer flexibility for learners pursuing <strong>IEB (Independent Examinations Board)</strong> 
              pathways for enhanced university preparation.
            </p>
          </div>

          {/* Grade Clusters */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {gradeCluster.map((cluster, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-lukhanyo-primary/10 hover:shadow-md transition-shadow">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-lukhanyo-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <i className={`${cluster.icon} text-2xl text-lukhanyo-accent`}></i>
                  </div>
                  <h3 className="text-xl font-semibold text-lukhanyo-primary">{cluster.title}</h3>
                  <p className="text-lukhanyo-accent font-medium">{cluster.grades}</p>
                </div>
                <p className="text-gray-600 text-sm mb-4">{cluster.description}</p>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-lukhanyo-primary mb-2">Key Subjects:</p>
                  {cluster.subjects.slice(0, 3).map((subject, idx) => (
                    <p key={idx} className="text-xs text-gray-600">• {subject}</p>
                  ))}
                  {cluster.subjects.length > 3 && (
                    <p className="text-xs text-lukhanyo-accent">+ {cluster.subjects.length - 3} more</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Extracurricular Activities */}
          <div className="bg-white rounded-xl p-8">
            <h3 className="text-2xl font-bold text-lukhanyo-primary mb-6 text-center">
              Extracurricular Excellence
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {extracurriculars.map((activity, index) => (
                <div key={index}>
                  <button
                    onClick={() => setActiveModal(activity.name)}
                    className="w-full bg-lukhanyo-primary/5 p-6 rounded-lg border border-lukhanyo-primary/10 hover:bg-lukhanyo-primary/10 transition-colors cursor-pointer"
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-lukhanyo-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <i className={`${activity.icon} text-xl text-lukhanyo-accent`}></i>
                      </div>
                      <h4 className="text-lg font-semibold text-lukhanyo-primary">{activity.name}</h4>
                      <p className="text-sm text-lukhanyo-accent mt-1">Click for details</p>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Modal */}
          {activeModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg p-6 max-w-md w-full">
                {extracurriculars.map((activity) => 
                  activity.name === activeModal && (
                    <div key={activity.name}>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xl font-bold text-lukhanyo-primary">{activity.name}</h4>
                        <button
                          onClick={() => setActiveModal(null)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700"
                        >
                          <i className="ri-close-line text-xl"></i>
                        </button>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <i className="ri-user-line text-lukhanyo-accent"></i>
                          <span className="text-gray-700">{activity.coach}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="ri-time-line text-lukhanyo-accent"></i>
                          <span className="text-gray-700">{activity.practice}</span>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
