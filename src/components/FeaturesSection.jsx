import { 
  Target, 
  TrendingUp, 
  FileText, 
  Bot, 
  Zap, 
  ChevronRight 
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Instant ATS Score Analysis",
      description: "Upload your resume and get real-time ATS compatibility scores for every job posting. Know exactly where you stand before applying.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Smart Match Tracking",
      description: "See your match percentage with each company's requirements. Our AI analyzes job descriptions and highlights your relevant skills.",
      color: "from-pink-500 to-pink-600"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "AI Resume Optimizer",
      description: "Our intelligent system automatically tailors your resume for each application, optimizing keywords and formatting for maximum ATS score.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "Interview Copilot",
      description: "Prepare confidently with AI-powered interview assistance. Get personalized questions, tips, and practice sessions for your target companies.",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <div id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-5 py-2 mb-6">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300 font-medium">Powerful Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Everything You Need to
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get Hired Faster
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Leverage cutting-edge AI technology to optimize your job search and stand out from the competition
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <div className="text-white">{feature.icon}</div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {feature.description}
              </p>
              <button className="text-purple-400 hover:text-purple-300 font-semibold flex items-center space-x-2 group/btn">
                <span>Learn more</span>
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default FeaturesSection;