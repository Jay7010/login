import { FileText, Target, Sparkles, CheckCircle } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      step: "01",
      title: "Upload Your Resume",
      description: "Simply upload your existing resume in any format. Our AI will analyze it instantly.",
      icon: <FileText className="w-8 h-8" />
    },
    {
      step: "02",
      title: "Browse & Match Jobs",
      description: "Explore thousands of jobs across all categories. See your match percentage in real-time.",
      icon: <Target className="w-8 h-8" />
    },
    {
      step: "03",
      title: "AI Optimizes Your Resume",
      description: "For each application, our AI automatically tailors your resume for maximum ATS score.",
      icon: <Sparkles className="w-8 h-8" />
    },
    {
      step: "04",
      title: "Apply & Track",
      description: "Apply with one click and track all your applications with interview preparation support.",
      icon: <CheckCircle className="w-8 h-8" />
    }
  ];

  return (
    <div id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Get started in minutes and transform your job search with AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-purple-500 to-transparent -translate-x-1/2 z-0"></div>
              )}
              <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all hover:shadow-xl hover:shadow-purple-500/20 z-10">
                <div className="text-6xl font-bold text-purple-500/20 mb-4">
                  {step.step}
                </div>
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mb-4 text-white">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default HowItWorksSection;