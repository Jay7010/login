
import './App.css';
// import HeroSection from "./components/HeroSection";
// import Navbar from "./components/Navbar";
// import CTASection from "./components/CTASection";
// import HowItWorksSection from "./components/HowItWorksSection";
// import StatsSection from "./components/StatsSection"
// import FeaturesSection from "./components/FeaturesSection";
// import Footer from "./components/Footer";
 import AuthPages from "./components/AuthPages";
import AskJobsLanding from './components/AskJobsLanding';
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer /> */}
      <AuthPages/>
      {/* <AskJobsLanding/> */}
    </div>
  );
}

export default App;
