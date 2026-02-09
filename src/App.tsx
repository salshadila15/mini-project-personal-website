Navbar
import Hero from './components/Hero.js';
import About from './components/About.js';
import Skills from './components/Skills.js';
import Portfolio from './components/Portofolio.js';
import Contact from './components/Contact.js';
import Navbar from './components/Navbar.js';
import Experience from './components/Experience.js';
import Testimonials from './components/Testimonials.js';

function App() {
  return (
    <div className="flex flex-col w-full min-h-screen overflow-y-auto bg-gray-900">
      <div className="w-full">
        <Navbar />
      </div>
      
      <div className="w-full">
        <Hero />
      </div>

      <div className="w-full">
        <About />
      </div>

      <div className="w-full">
        <Skills />
      </div>

      <div className="w-full">
        <Portfolio />
      </div>

      <div className="w-full">
        <Experience />
      </div>

      <div className="w-full">
        <Testimonials />
      </div>

      <div className="w-full">
        <Contact />
      </div>

      

    </div>
  );
}

export default App;