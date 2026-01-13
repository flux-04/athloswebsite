export function CaseStudies() {
  const featuredCase = {
    title: "World Athletics Youth Development Transformation",
    client: "World Athletics",
    duration: "2024-2028",
    challenge: "50% dropout rate among young elite athletes due to burnout, inadequate support systems, and safety concerns across member federations.",
    solution: "Comprehensive 4-year strategy including digital hub development, coaching certification framework, and integrated safeguarding protocols.",
    impact: [
      { metric: "15%", description: "Reduction in athlete dropout rates" },
      { metric: "90%", description: "Coach safeguarding certification compliance" },
      { metric: "50+", description: "Member federations participating" },
      { metric: "94%", description: "Athlete satisfaction improvement" }
    ],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop"
  };

  const additionalCases = [
    {
      title: "National Swimming Federation Coach Certification",
      client: "European Swimming Federation",
      duration: "18 months",
      challenge: "Inconsistent coaching standards and lack of unified certification across 25 member countries.",
      solution: "Developed comprehensive competency-based certification program with digital learning platform and assessment framework.",
      results: [
        "2,500+ coaches certified",
        "85% improvement in coaching quality scores",
        "Unified standards across all member countries"
      ],
      image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&h=400&fit=crop"
    },
    {
      title: "Regional Basketball Talent Pathway Redesign",
      client: "Basketball Federation of Asia",
      duration: "2 years",
      challenge: "Fragmented talent identification and development systems leading to missed opportunities and athlete burnout.",
      solution: "Redesigned talent pathway with integrated player development framework, mental health support, and family education programs.",
      results: [
        "40% increase in talent retention",
        "New digital scouting platform deployed",
        "Comprehensive wellbeing support system"
      ],
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-apex-blue to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Transformational Results
            </h1>
            <p className="text-xl text-blue-100">
              Discover how our strategic partnerships have revolutionized youth sports development across the globe, creating lasting positive impact for athletes, coaches, and federations.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="inline-flex items-center bg-apex-blue/10 rounded-full px-4 py-2 text-sm font-medium text-apex-blue mb-4">
              Featured Partnership
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">{featuredCase.title}</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-apex-blue rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">WA</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{featuredCase.client}</h3>
                  <p className="text-gray-600">Strategic Partnership • {featuredCase.duration}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-red-600 font-bold text-sm">C</span>
                    </span>
                    Challenge
                  </h4>
                  <p className="text-gray-600 ml-11">{featuredCase.challenge}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-blue-600 font-bold text-sm">S</span>
                    </span>
                    Solution
                  </h4>
                  <p className="text-gray-600 ml-11">{featuredCase.solution}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-green-600 font-bold text-sm">I</span>
                    </span>
                    Impact
                  </h4>
                  <div className="grid grid-cols-2 gap-4 ml-11">
                    {featuredCase.impact.map((item, index) => (
                      <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-apex-blue">{item.metric}</div>
                        <div className="text-sm text-gray-600">{item.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button className="bg-apex-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
                Download Full Case Study
              </button>
            </div>

            <div className="space-y-6">
              <img 
                src={featuredCase.image}
                alt="World Athletics partnership"
                className="w-full h-64 object-cover rounded-xl"
              />
              
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Project Timeline & Milestones</h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-apex-blue rounded-full"></div>
                    <div>
                      <span className="font-medium text-gray-900">Phase 1:</span>
                      <span className="text-gray-600 ml-2">Research & Framework Development</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-apex-yellow rounded-full"></div>
                    <div>
                      <span className="font-medium text-gray-900">Phase 2:</span>
                      <span className="text-gray-600 ml-2">Digital Platform Creation</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div>
                      <span className="font-medium text-gray-900">Phase 3:</span>
                      <span className="text-gray-600 ml-2">Global Rollout & Training</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                    <div>
                      <span className="font-medium text-gray-900">Phase 4:</span>
                      <span className="text-gray-600 ml-2">Evaluation & Optimization</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-apex-blue/5 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Innovations</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-apex-blue rounded-full mr-3"></span>
                    AI-powered athlete wellbeing monitoring system
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-apex-blue rounded-full mr-3"></span>
                    Integrated safeguarding reporting platform
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-apex-blue rounded-full mr-3"></span>
                    Multi-language coach certification system
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-apex-blue rounded-full mr-3"></span>
                    Real-time performance analytics dashboard
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              More Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Proven results across diverse sports and regions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {additionalCases.map((caseStudy, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
                <img 
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-apex-blue bg-apex-blue/10 px-3 py-1 rounded-full">
                      {caseStudy.client}
                    </span>
                    <span className="text-sm text-gray-500">{caseStudy.duration}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{caseStudy.title}</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Challenge</h4>
                      <p className="text-sm text-gray-600">{caseStudy.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Solution</h4>
                      <p className="text-sm text-gray-600">{caseStudy.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Key Results</h4>
                      <ul className="space-y-1">
                        {caseStudy.results.map((result, resultIndex) => (
                          <li key={resultIndex} className="text-sm text-gray-600 flex items-center">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <button className="mt-6 text-apex-blue font-medium hover:text-blue-800 transition-colors">
                    Read Full Case Study →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Visualization Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Impact by the Numbers
            </h2>
            <p className="text-xl text-gray-600">
              Measurable outcomes across our global partnerships
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-apex-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-apex-blue">50+</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Organizations</h3>
              <p className="text-gray-600">Sports federations and leagues transformed</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-600">15K+</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Coaches</h3>
              <p className="text-gray-600">Professionals trained and certified</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-yellow-600">100K+</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Athletes</h3>
              <p className="text-gray-600">Young athletes positively impacted</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-red-600">25%</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Improvement</h3>
              <p className="text-gray-600">Average performance enhancement</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-apex-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join the growing community of sports organizations transforming youth development with evidence-based strategies.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-apex-yellow text-apex-blue px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
              Start Your Transformation
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-apex-blue transition-colors">
              View All Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
