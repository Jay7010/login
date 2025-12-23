import { Briefcase, TrendingUp, Star, Bot } from "lucide-react";

const StatsSection = () => {
  const stats = [
    { number: "50K+", label: "Active Jobs", icon: <Briefcase className="w-6 h-6" /> },
    { number: "95%", label: "ATS Pass Rate", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "1000+", label: "Partner Companies", icon: <Star className="w-6 h-6" /> },
    { number: "24/7", label: "AI Assistance", icon: <Bot className="w-6 h-6" /> }
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl mb-4 group-hover:scale-110 transition-transform border border-purple-500/20">
                <div className="text-purple-400">{stat.icon}</div>
              </div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default StatsSection;
