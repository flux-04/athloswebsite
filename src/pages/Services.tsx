export function Services() {
  const services = [
    {
      title: "Strategic Analysis & Benchmarking",
      icon: "📊",
      description: "Comprehensive assessment and competitive analysis to identify opportunities and optimize performance across your sporting ecosystem.",
      features: [
        "SWOT Analysis & Strategic Planning",
        "Competitive Benchmarking Studies",
        "Ecosystem Mapping & Stakeholder Analysis",
        "Performance Metrics Development",
        "Market Research & Trend Analysis",
        "ROI Assessment & Business Cases"
      ],
      brochure: "strategic-analysis-brochure.pdf",
      color: "blue"
    },
    {
      title: "Coach Development Systems",
      icon: "🎯",
      description: "Evidence-based frameworks for coach education, certification, and ongoing professional development with integrated safeguarding protocols.",
      features: [
        "Competency-Based Certification Programs",
        "Safeguarding & Child Protection Training",
        "Mentorship & Support Networks",
        "Digital Learning Platforms",
        "Assessment & Quality Assurance",
        "Continuing Education Pathways"
      ],
      brochure: "coach-development-brochure.pdf",
      color: "yellow"
    },
    {
      title: "Youth Athlete Engagement",
      icon: "🚀",
      description: "Innovative digital solutions and development frameworks that prioritize athlete wellbeing while maximizing sporting potential.",
      features: [
        "Digital Engagement Platforms",
        "Holistic Development Toolkits",
        "Mental Health & Wellbeing Support",
        "Career Transition Planning",
        "Talent Identification Systems",
        "Parent & Family Education Programs"
      ],
      brochure: "youth-engagement-brochure.pdf",
      color: "green"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Assessment",
      description: "Comprehensive analysis of your current systems, challenges, and objectives through stakeholder interviews and data review."
    },
    {
      step: "02",
      title: "Strategy Development",
      description: "Custom framework design based on best practices, research insights, and your specific organizational needs."
    },
    {
      step: "03",
      title: "Implementation Planning",
      description: "Detailed roadmap with timelines, resource requirements, and success metrics for systematic rollout."
    },
    {
      step: "04",
      title: "Deployment & Training",
      description: "Hands-on implementation support with comprehensive training programs for all stakeholders."
    },
    {
      step: "05",
      title: "Monitoring & Optimization",
      description: "Ongoing evaluation and refinement to ensure sustained success and continuous improvement."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-apex-blue to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Comprehensive Sports Strategy Solutions
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              From strategic analysis to implementation, we provide end-to-end solutions that transform youth sports ecosystems and create lasting positive impact.
            </p>
            <button className="bg-apex-yellow text-apex-blue px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Three Pillars of Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our integrated approach addresses every aspect of youth sports development, from strategic planning to grassroots implementation.
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl">{service.icon}</span>
                    <h3 className="text-3xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-lg text-gray-600">{service.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          service.color === 'blue' ? 'bg-apex-blue' :
                          service.color === 'yellow' ? 'bg-apex-yellow' : 'bg-green-500'
                        }`}></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                      service.color === 'blue' ? 'bg-apex-blue text-white hover:bg-blue-800' :
                      service.color === 'yellow' ? 'bg-apex-yellow text-apex-blue hover:bg-yellow-400' :
                      'bg-green-600 text-white hover:bg-green-700'
                    }`}>
                      Learn More
                    </button>
                    <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-gray-400 transition-colors">
                      Download Brochure
                    </button>
                  </div>
                </div>

                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className={`rounded-2xl p-8 ${
                    service.color === 'blue' ? 'bg-blue-50' :
                    service.color === 'yellow' ? 'bg-yellow-50' : 'bg-green-50'
                  }`}>
                    <img 
                      src={`https://images.unsplash.com/photo-${
                        index === 0 ? '1551434678-e185b0b4aa84' : // Analytics/strategy
                        index === 1 ? '1571019613-c6b624c5b5b0' : // Coaching
                        '1544717297-3f5c4e5b4e5b' // Youth athletes
                      }?w=600&h=400&fit=crop`}
                      alt={service.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="mt-6">
                      <h4 className="text-xl font-semibold text-gray-900 mb-3">Key Outcomes</h4>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className={`text-2xl font-bold ${
                            service.color === 'blue' ? 'text-apex-blue' :
                            service.color === 'yellow' ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {index === 0 ? '25%' : index === 1 ? '90%' : '15%'}
                          </div>
                          <div className="text-xs text-gray-600">
                            {index === 0 ? 'Performance Improvement' : index === 1 ? 'Certification Rate' : 'Dropout Reduction'}
                          </div>
                        </div>
                        <div>
                          <div className={`text-2xl font-bold ${
                            service.color === 'blue' ? 'text-apex-blue' :
                            service.color === 'yellow' ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {index === 0 ? '50+' : index === 1 ? '10K+' : '94%'}
                          </div>
                          <div className="text-xs text-gray-600">
                            {index === 0 ? 'Organizations Served' : index === 1 ? 'Coaches Trained' : 'Satisfaction Rate'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach that ensures successful outcomes and sustainable impact across all our engagements.
            </p>
          </div>

          <div className="relative">
            {/* Process Timeline */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200"></div>
            
            <div className="space-y-12">
              {processSteps.map((step, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-apex-blue rounded-full flex items-center justify-center">
                          <span className="text-white font-bold">{step.step}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                  
                  <div className="hidden lg:block w-4 h-4 bg-apex-blue rounded-full border-4 border-white shadow-lg relative z-10"></div>
                  
                  <div className="lg:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Specialized Expertise
            </h2>
            <p className="text-xl text-gray-600">
              Deep knowledge across key areas of youth sports development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Safeguarding</h3>
              <p className="text-sm text-gray-600">Child protection protocols and risk management frameworks</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance Analytics</h3>
              <p className="text-sm text-gray-600">Data-driven insights for athlete and program optimization</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Education & Training</h3>
              <p className="text-sm text-gray-600">Comprehensive learning programs for coaches and administrators</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-sm text-gray-600">Digital transformation and technology integration</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-apex-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Sports Program?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss how our proven strategies can help you achieve your youth development goals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-apex-yellow text-apex-blue px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
              Schedule Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-apex-blue transition-colors">
              Download Service Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
