import Navbar from "./components/Navbar";
import SceneCanvas from "./components/page/SceneCanvas";
import HeroComponent from "./components/heroComponent";
import Marquee from "./components/marquee";

function App() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Main Canvas Section */}
      <SceneCanvas />
      
      {/* Fixed UI Overlay */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-40">
        <HeroComponent />
      </div>

      {/* Marquee Component - Fixed at bottom */}
      <Marquee />
    </div>
  );
}

export default App;
