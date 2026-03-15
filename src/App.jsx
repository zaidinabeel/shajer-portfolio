import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import ScrollProgress from "./components/ScrollProgress";
import Footer  from "./components/Footer";
import Resume from "./components/Resume";
import AIVideos from "./components/AIVideos";


function App() {
  return (
    <div className="relative text-white bg-slate-900 overflow-hidden">
  <div className="absolute w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full -top-40 -left-40"></div>
  <div className="absolute w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -bottom-40 -right-40"></div>

    <div className="text-white bg-slate-900">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <AIVideos />
      <Metrics />
      <Skills />
      <Experience />
      <Resume />
      <Contact />
      <Footer />
    </div></div> 
  );
}

export default App;
