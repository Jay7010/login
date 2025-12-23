import React, { useState, useEffect } from 'react';
import { Sparkles, Users, Briefcase, Video, FileText, Target, Zap, CheckCircle, ArrowRight, Play, Star, TrendingUp, Clock, MessageSquare, Search, BarChart3 } from 'lucide-react';

const AskJobsLanding = () => {
  const [activeTab, setActiveTab] = useState('seeker');
  const [isVisible, setIsVisible] = useState(false);
  const [statsCount, setStatsCount] = useState({ jobs: 0, candidates: 0, matches: 0 });

  useEffect(() => {
    setIsVisible(true);
    // Animate stats
    const interval = setInterval(() => {
      setStatsCount(prev => ({
        jobs: Math.min(prev.jobs + 500, 50000),
        candidates: Math.min(prev.candidates + 300, 25000),
        matches: Math.min(prev.matches + 2, 98)
      }));
    }, 20);
    
    setTimeout(() => clearInterval(interval), 2000);
    return () => clearInterval(interval);
  }, []);

  const seekerFeatures = [
    { icon: <Target className="w-6 h-6" />, title: "AI Job Matching", desc: "Get percentage-based matches using your resume, skills, and experience" },
    { icon: <FileText className="w-6 h-6" />, title: "Resume Optimization", desc: "AI optimizes your resume for each job with ATS-friendly formatting" },
    { icon: <Video className="w-6 h-6" />, title: "90-Sec Video Pitch", desc: "Stand out with a personal video introduction to recruiters" },
    { icon: <MessageSquare className="w-6 h-6" />, title: "AI Mock Interviews", desc: "Practice with AI and get detailed feedback on your performance" }
  ];

  const recruiterFeatures = [
    { icon: <Video className="w-6 h-6" />, title: "AI Video Interviews", desc: "Automated first-round screening with AI-powered video interviews" },
    { icon: <Search className="w-6 h-6" />, title: "Smart Talent Search", desc: "Find candidates with AI-powered matching, not just keywords" },
    { icon: <Zap className="w-6 h-6" />, title: "AI Job Descriptions", desc: "Generate professional job posts with industry-standard keywords" },
    { icon: <BarChart3 className="w-6 h-6" />, title: "Full ATS System", desc: "Track candidates from application to offer with complete pipeline" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#C02C2A] to-[#730F11] bg-clip-text text-transparent">AskJobs.ai</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="text-gray-700 hover:text-[#C02C2A] transition">Features</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-[#C02C2A] transition">How It Works</a>
            <a href="#pricing" className="text-gray-700 hover:text-[#C02C2A] transition">Pricing</a>
          </div>
          <button className="px-6 py-2 bg-gradient-to-r from-[#C02C2A] to-[#730F11] text-white rounded-lg hover:shadow-lg transition">
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-gray-50 opacity-60"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center space-x-2 bg-red-50 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#C02C2A]" />
              <span className="text-sm font-medium text-[#C02C2A]">Powered by Advanced AI</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Find Your Perfect Match<br />
              <span className="bg-gradient-to-r from-[#C02C2A] to-[#730F11] bg-clip-text text-transparent">
                With AI Precision
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              AI-powered job matching, resume optimization, and video interviews. 
              Connect the right talent with the right opportunities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button className="group px-8 py-4 bg-gradient-to-r from-[#C02C2A] to-[#730F11] text-white rounded-lg text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center">
                For Job Seekers
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white text-[#C02C2A] border-2 border-[#C02C2A] rounded-lg text-lg font-semibold hover:bg-red-50 transition flex items-center justify-center">
                For Recruiters
                <Briefcase className="ml-2 w-5 h-5" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#C02C2A] to-[#730F11] bg-clip-text text-transparent mb-2">
                  {statsCount.jobs.toLocaleString()}+
                </div>
                <div className="text-gray-600">Active Jobs</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#C02C2A] to-[#730F11] bg-clip-text text-transparent mb-2">
                  {statsCount.candidates.toLocaleString()}+
                </div>
                <div className="text-gray-600">Candidates</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#C02C2A] to-[#730F11] bg-clip-text text-transparent mb-2">
                  {statsCount.matches}%
                </div>
                <div className="text-gray-600">Match Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USP Highlights */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-[#C02C2A]">AskJobs.ai?</span>
            </h2>
            <p className="text-xl text-gray-600">Unique features that set us apart</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Resume Optimization</h3>
              <p className="text-gray-600 mb-4">
                Transform "Handled data" into "Optimized and analyzed datasets to improve efficiency by 20%"
              </p>
              <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg">
                <div className="text-sm font-semibold text-[#C02C2A] mb-2">ATS Score: 92%</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#C02C2A] to-[#730F11] h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-xl flex items-center justify-center mb-6">
                <Video className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">90-Second Video Pitch</h3>
              <p className="text-gray-600 mb-4">
                Stand out from the crowd with a personal video introduction that recruiters actually see
              </p>
              <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C02C2A]/20 to-[#730F11]/20"></div>
                <Play className="w-12 h-12 text-white relative z-10" />
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Job Matching</h3>
              <p className="text-gray-600 mb-4">
                AI analyzes your resume and matches you with jobs based on skills, experience, and location
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Skills Match</span>
                  <span className="font-semibold text-[#C02C2A]">95%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Experience Match</span>
                  <span className="font-semibold text-[#C02C2A]">88%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Location Match</span>
                  <span className="font-semibold text-[#C02C2A]">100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Tab */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features for Everyone
            </h2>
            <p className="text-xl text-gray-600 mb-8">Choose your path and explore what we offer</p>
            
            <div className="inline-flex bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('seeker')}
                className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'seeker'
                    ? 'bg-gradient-to-r from-[#C02C2A] to-[#730F11] text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="w-5 h-5 inline mr-2" />
                Job Seekers
              </button>
              <button
                onClick={() => setActiveTab('recruiter')}
                className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'recruiter'
                    ? 'bg-gradient-to-r from-[#C02C2A] to-[#730F11] text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Briefcase className="w-5 h-5 inline mr-2" />
                Recruiters
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {(activeTab === 'seeker' ? seekerFeatures : recruiterFeatures).map((feature, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 hover:border-[#C02C2A] hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-[#F8F8F8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">Get started in just 3 simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] transform -translate-y-1/2" style={{width: '66%', left: '17%'}}></div>
            
            {[
              { step: '01', title: 'Upload Your Resume', desc: 'Sign up and upload your resume. Our AI instantly analyzes it.', icon: <FileText className="w-8 h-8" /> },
              { step: '02', title: 'Get AI Matches', desc: 'Receive percentage-based job matches tailored to your profile.', icon: <Target className="w-8 h-8" /> },
              { step: '03', title: 'Apply & Stand Out', desc: 'Apply with optimized resume and optional video pitch.', icon: <Zap className="w-8 h-8" /> }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-full flex items-center justify-center text-white mb-6 mx-auto relative z-10">
                    {item.icon}
                  </div>
                  <div className="text-5xl font-bold text-gray-200 absolute top-4 right-8">{item.step}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{item.title}</h3>
                  <p className="text-gray-600 text-center leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-gray-600">Real stories from real users</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Software Engineer', text: 'The AI resume optimization got me 3x more interviews. The 90-second video pitch feature made me stand out!', rating: 5 },
              { name: 'Michael Chen', role: 'HR Manager', text: 'AI video interviews saved us 20 hours per week. The candidate matching is incredibly accurate.', rating: 5 },
              { name: 'Priya Sharma', role: 'Data Analyst', text: 'Found my dream job in 2 weeks. The job match percentage helped me focus on the right opportunities.', rating: 5 }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:border-[#C02C2A] transition-all">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C02C2A] text-[#C02C2A]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Find Your Perfect Match?
          </h2>
          <p className="text-xl mb-10 text-white/90">
            Join thousands of job seekers and recruiters using AI to make better connections
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#C02C2A] rounded-lg text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
              Get Started Free
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white/10 transition">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">AskJobs.ai</span>
              </div>
              <p className="text-sm">AI-powered job matching platform connecting talent with opportunities.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">For Job Seekers</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Find Jobs</a></li>
                <li><a href="#" className="hover:text-white transition">Resume Builder</a></li>
                <li><a href="#" className="hover:text-white transition">Career Coach</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">For Recruiters</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Post Jobs</a></li>
                <li><a href="#" className="hover:text-white transition">Find Talent</a></li>
                <li><a href="#" className="hover:text-white transition">ATS System</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 AskJobs.ai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AskJobsLanding;