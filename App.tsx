
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AIChatbot from './components/AIChatbot';
import Home from './pages/Home';
import About from './pages/About';
import Facilities from './pages/Facilities';
import Contact from './pages/Contact';
import Admissions from './pages/Admissions';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-amber-200 selection:text-blue-900">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admission" element={<Admissions />} />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-white py-20 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-16">
              <div className="col-span-1 md:col-span-2 space-y-8">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-500 p-2 rounded-xl text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  <span className="text-2xl font-black">INDUS SCHOOL</span>
                </div>
                <p className="text-slate-400 max-w-md text-lg">
                  Shaping the future through a blend of traditional values and 21st-century skills. From Play School to 10th Class, we nurture excellence.
                </p>
                <div className="flex gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-white/10 cursor-pointer transition-all">
                      <div className="w-5 h-5 bg-current rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-bold text-amber-400 mb-8 uppercase tracking-widest text-xs">Navigation</h4>
                <ul className="space-y-4 text-slate-400 font-medium">
                  <li className="hover:text-white cursor-pointer transition-colors">Home</li>
                  <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Facilities</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Admissions</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-amber-400 mb-8 uppercase tracking-widest text-xs">Visit</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li>Sector 12, Academic District, New Delhi</li>
                  <li>+91 98765 43210</li>
                  <li>info@indusschool.edu</li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              <p>© 2024 INDUS SCHOOL. ALL RIGHTS RESERVED.</p>
              <div className="flex gap-8">
                <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                <span className="hover:text-white cursor-pointer transition-colors">Affiliation Details</span>
              </div>
            </div>
          </div>
        </footer>

        <AIChatbot />
      </div>
    </Router>
  );
};

export default App;
