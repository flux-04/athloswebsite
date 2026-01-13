import { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export function Home() {
  const [email, setEmail] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const subscribeNewsletter = useMutation(api.contacts.subscribeNewsletter);

  const clients = [
    "World Athletics",
    "International Swimming Federation",
    "European Basketball League",
    "National Olympic Committee",
    "Youth Sports Foundation"
  ];

  const caseStudyStats = [
    { label: "Dropout Reduction", value: "15%" },
    { label: "Coach Certification", value: "90%" },
    { label: "Athlete Satisfaction", value: "94%" },
    { label: "Federation Partners", value: "12+" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % clients.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [clients.length]);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      const result = await subscribeNewsletter({ email });
      if (result.success) {
        toast.success("Successfully subscribed to our newsletter!");
        setEmail("");
      } else {
        toast.error(result.message || "Failed to subscribe");
      }
    } catch (error) {
      toast.error("Failed to subscribe. Please try again.");
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 to-teal-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                <span className="w-2 h-2 bg-apex-yellow rounded-full mr-2"></span>
                World Athletics Official Partner
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Redefining Youth Sports
                <span className="text-apex-yellow block">Development</span>
              </h1>
              <p className="text-xl text-emerald-100 max-w-lg">
                Data-driven strategies that transform athlete ecosystems and build sustainable sporting excellence for the next generation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-apex-yellow text-apex-blue px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
                  Partner with Us
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-700 transition-colors">
                  View Case Studies
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
                <h3 className="text-2xl font-bold">Our Impact</h3>
                <div className="grid grid-cols-2 gap-6">
                  {caseStudyStats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-apex-yellow">{stat.value}</div>
                      <div className="text-sm text-emerald-100">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Leading Sports Organizations Choose Apex
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine deep sports expertise with cutting-edge analytics to deliver transformational results for athletes, coaches, and federations worldwide.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-apex-blue/10 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-apex-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Data-Driven Strategies</h3>
              <p className="text-gray-600 mb-6">
                Advanced analytics and benchmarking tools that provide actionable insights for performance optimization and strategic decision-making.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-apex-blue rounded-full mr-3"></span>
                  Performance Analytics
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-apex-blue rounded-full mr-3"></span>
                  Competitive Benchmarking
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-apex-blue rounded-full mr-3"></span>
                  Ecosystem Mapping
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-apex-yellow/20 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-apex-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Holistic Athlete Development</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive frameworks that address technical, physical, mental, and social aspects of athlete development with safeguarding at the core.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-apex-yellow rounded-full mr-3"></span>
                  Safeguarding Systems
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-apex-yellow rounded-full mr-3"></span>
                  Mental Health Support
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-apex-yellow rounded-full mr-3"></span>
                  Career Transition Planning
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Federation Expertise</h3>
              <p className="text-gray-600 mb-6">
                Deep understanding of international sports governance, compliance requirements, and best practices from our partnerships with leading federations.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  IOC Agenda 2020+5 Alignment
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Governance Frameworks
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  International Standards
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center bg-apex-blue/10 rounded-full px-4 py-2 text-sm font-medium text-apex-blue">
                Featured Case Study
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Transforming Youth Athletics with World Athletics
              </h2>
              <p className="text-xl text-gray-600">
                Our 4-year strategic partnership addresses the critical challenge of youth athlete dropout through innovative digital solutions and comprehensive coaching frameworks.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-red-600 font-bold text-sm">C</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Challenge</h4>
                    <p className="text-gray-600">50% dropout rate among young elite athletes due to burnout, inadequate support systems, and safety concerns.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-sm">S</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Solution</h4>
                    <p className="text-gray-600">Comprehensive digital hub with coaching certification, safeguarding protocols, and athlete development toolkits.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold text-sm">I</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Impact</h4>
                    <p className="text-gray-600">15% reduction in dropout rates and 90% coach certification compliance across 50+ member federations.</p>
                  </div>
                </div>
              </div>

              <button className="bg-apex-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
                Read Full Case Study
              </button>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-gray-900">Project Timeline</h4>
                    <span className="text-sm text-gray-500">2024-2028</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-apex-blue rounded-full"></div>
                      <span className="text-sm text-gray-700">Research & Analysis Phase</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-apex-yellow rounded-full"></div>
                      <span className="text-sm text-gray-700">Digital Platform Development</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Global Implementation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      <span className="text-sm text-gray-700">Evaluation & Optimization</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-apex-blue">50+</div>
                        <div className="text-xs text-gray-600">Member Federations</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-apex-yellow">10K+</div>
                        <div className="text-xs text-gray-600">Coaches Trained</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Carousel */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Trusted by Leading Sports Organizations</h2>
            <p className="text-gray-600">Partnering with federations, leagues, and organizations worldwide</p>
          </div>
          
          <div className="relative overflow-hidden">
            <div className="flex items-center justify-center space-x-12">
              {clients.map((client, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 transition-opacity duration-500 ${
                    index === currentSlide ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <div className="bg-white rounded-lg px-8 py-4 shadow-sm">
                    <span className="text-lg font-semibold text-gray-700">{client}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-apex-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Stay Ahead of Youth Sports Trends
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get our exclusive insights on the latest developments in youth sports strategy, safeguarding, and athlete development.
          </p>
          
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-apex-yellow outline-none"
              required
            />
            <button
              type="submit"
              className="bg-apex-yellow text-apex-blue px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Subscribe
            </button>
          </form>
          
          <p className="text-sm text-blue-200 mt-4">
            Download our free guide: "5 Trends Shaping Youth Sports Development in 2025"
          </p>
        </div>
      </section>
    </div>
  );
}
