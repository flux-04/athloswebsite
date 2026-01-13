export function About() {
  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Strategy Director",
      bio: "Former Olympic swimmer turned sports scientist with 15+ years in federation strategy. PhD in Sports Psychology from Stanford.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Marcus Thompson",
      role: "Head of Safeguarding",
      bio: "Child protection specialist and former national team coach. Leads safeguarding implementation across 20+ international federations.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Elena Rodriguez",
      role: "Coaching Development Lead",
      bio: "Master coach educator with expertise in talent identification and long-term athlete development. Former Spanish national team coach.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "James Park",
      role: "Digital Innovation Specialist",
      bio: "Technology strategist specializing in sports analytics and digital transformation. Former product lead at major sports tech companies.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    }
  ];

  const testimonials = [
    {
      quote: "Apex Sports Strategy transformed our approach to youth development. Their data-driven insights and safeguarding frameworks have been game-changing for our federation.",
      author: "Maria Gonzalez",
      title: "Secretary General, European Athletics Federation",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face"
    },
    {
      quote: "The coaching certification system developed by Apex has elevated our standards globally. We've seen remarkable improvements in coach competency and athlete satisfaction.",
      author: "David Kim",
      title: "Development Director, International Swimming Federation",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-apex-blue to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Pioneering the Future of Youth Sports
            </h1>
            <p className="text-xl text-blue-100">
              Founded by former athletes and sports scientists, we combine deep sporting heritage with cutting-edge research to create transformational strategies for the next generation of athletes.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Our Story</h2>
              <p className="text-lg text-gray-600">
                Apex Sports Strategy was born from a shared vision among former elite athletes and sports scientists who witnessed firsthand the challenges facing youth sports development globally.
              </p>
              <p className="text-gray-600">
                After experiencing the gaps in systematic support, safeguarding protocols, and evidence-based coaching development, our founders came together in 2019 to create a consultancy that would bridge the divide between academic research and practical implementation.
              </p>
              <p className="text-gray-600">
                Today, we're proud to be the official strategic partner of World Athletics and work with federations across six continents to create safer, more effective, and more inclusive sporting environments for young athletes.
              </p>
              
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-apex-blue">50+</div>
                  <div className="text-sm text-gray-600">Federations Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-apex-blue">15K+</div>
                  <div className="text-sm text-gray-600">Coaches Trained</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-apex-blue">6</div>
                  <div className="text-sm text-gray-600">Continents</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gray-100 rounded-2xl p-8">
                <img 
                  src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop" 
                  alt="Team collaboration" 
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="mt-6 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Our Mission</h3>
                  <p className="text-gray-600">
                    To create sustainable, evidence-based frameworks that prioritize athlete wellbeing while maximizing sporting potential through innovative strategy and technology.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A diverse group of former athletes, sports scientists, and technology experts united by our passion for transforming youth sports development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-apex-blue font-medium mb-4">{member.role}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Apex Framework */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">The Apex Framework</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven methodology that has transformed youth sports programs across the globe, ensuring sustainable and measurable outcomes.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-red-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Research</h3>
              <p className="text-gray-600">
                Comprehensive analysis of current systems, stakeholder needs, and performance benchmarks using advanced analytics and global best practices.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Strategy</h3>
              <p className="text-gray-600">
                Development of tailored frameworks that address specific challenges while aligning with international standards and organizational goals.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-yellow-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Implementation</h3>
              <p className="text-gray-600">
                Systematic rollout with comprehensive training, digital platform deployment, and ongoing support to ensure successful adoption.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-600">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Evaluation</h3>
              <p className="text-gray-600">
                Continuous monitoring and optimization using data-driven insights to ensure long-term success and measurable impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Our Partners Say</h2>
            <p className="text-xl text-gray-600">Trusted by sports leaders worldwide</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-start space-x-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author}
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div>
                    <blockquote className="text-lg text-gray-700 mb-4">
                      "{testimonial.quote}"
                    </blockquote>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.author}</div>
                      <div className="text-sm text-gray-600">{testimonial.title}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values & Certifications */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Values</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-apex-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-apex-blue font-bold">A</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Athlete-Centric</h3>
                    <p className="text-gray-600">Every decision prioritizes athlete wellbeing and long-term development</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-apex-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-apex-blue font-bold">E</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Evidence-Based</h3>
                    <p className="text-gray-600">All strategies grounded in rigorous research and data analysis</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-apex-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-apex-blue font-bold">I</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Inclusive</h3>
                    <p className="text-gray-600">Creating opportunities for all athletes regardless of background</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-apex-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-apex-blue font-bold">S</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Sustainable</h3>
                    <p className="text-gray-600">Building systems that create lasting positive change</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Certifications & Partnerships</h2>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-apex-blue rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">WA</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">World Athletics Official Partner</h4>
                    <p className="text-sm text-gray-600">4-year strategic partnership (2024-2028)</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">IOC</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">IOC Agenda 2020+5 Aligned</h4>
                    <p className="text-sm text-gray-600">Certified implementation partner</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">S</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Safeguarding Certification</h4>
                    <p className="text-sm text-gray-600">International child protection standards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
