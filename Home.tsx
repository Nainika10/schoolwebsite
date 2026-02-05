
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/40 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=2000" 
            alt="Students Studying" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
          <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-400/50">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-ping"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-100">Admissions Open 2024-25</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black leading-tight tracking-tight">
              Leading the Way <br />
              <span className="text-amber-400 italic">Indus Excellence</span>
            </h1>
            
            <p className="text-xl text-blue-50 font-medium max-w-xl leading-relaxed">
              Providing a nurturing environment from <span className="font-bold underline decoration-amber-400">Play School to 10th Class</span>. Empowering young minds through holistic education and character building.
            </p>
            
            <div className="flex flex-wrap gap-5 pt-4">
              <Link to="/admission" className="bg-amber-500 text-white px-10 py-4 rounded-xl font-black hover:bg-amber-600 transition-all transform hover:-translate-y-1 shadow-2xl hover:shadow-amber-500/30">
                Enroll Your Child
              </Link>
              <Link to="/facilities" className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-10 py-4 rounded-xl font-black hover:bg-white hover:text-blue-900 transition-all transform hover:-translate-y-1">
                Explore Campus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Life at INDUS Section (Featuring the provided image theme) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 h-[500px] relative overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=2000" 
              alt="Students in classroom" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-900/10 hover:bg-transparent transition-colors duration-500"></div>
          </div>
          <div className="lg:w-1/2 p-12 lg:p-20 space-y-8">
            <span className="text-amber-500 font-black uppercase tracking-widest text-xs">Life at INDUS</span>
            <h2 className="text-4xl md:text-5xl font-black text-blue-900 leading-tight">
              Safety, Smiles, & Success
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              At INDUS, we prioritize a safe and joyful environment where every student can shine. Our modern classrooms are spaces of discovery, where technology meets traditional care, ensuring your child gives a "thumbs up" to learning every single day.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Student" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold text-slate-500">
                Joined by <span className="text-blue-900">200+</span> new students this term
              </p>
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-blue-900 font-black group">
              Learn more about our culture
              <span className="w-8 h-[2px] bg-amber-400 group-hover:w-12 transition-all"></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Grade Levels Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-black text-blue-900">Our Education Journey</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">From the first step to the graduation gown, we walk with your child.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { level: 'Play School & Pre-K', age: '2 - 4 Years', icon: '🎨', desc: 'Focusing on sensory learning, play, and foundational social skills in a colorful environment.' },
            { level: 'Primary (1st to 5th)', age: '5 - 10 Years', icon: '📚', desc: 'Building strong foundations in literacy, numeracy, and environmental awareness.' },
            { level: 'Secondary (6th to 10th)', age: '11 - 15 Years', icon: '🧬', desc: 'Advanced academic rigor combined with sports and leadership training for future ready citizens.' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl hover:shadow-blue-900/10 transition-all group hover:-translate-y-2">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-blue-900 group-hover:scale-110 transition-all text-blue-900 group-hover:text-white">
                {item.icon}
              </div>
              <h3 className="text-2xl font-black text-blue-900 mb-2">{item.level}</h3>
              <p className="text-amber-500 font-bold text-sm mb-4">{item.age}</p>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Contact Teaser */}
      <section className="bg-blue-900 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-800 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-white space-y-6">
              <h2 className="text-4xl md:text-5xl font-black">Want to see INDUS in action?</h2>
              <p className="text-blue-200 text-lg max-w-xl">Book a campus tour today and meet our dedicated faculty members. Experience the atmosphere where your child will thrive.</p>
              <div className="flex gap-4">
                <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-xl font-bold hover:bg-amber-400 hover:text-white transition-all">
                  Book a Visit
                </Link>
                <a href="tel:+919876543210" className="flex items-center gap-2 text-white font-bold border-b-2 border-amber-400 pb-1">
                  Call: +91 98765 43210
                </a>
              </div>
            </div>
            <div className="w-full max-w-md bg-white p-8 rounded-[2rem] shadow-2xl">
              <h3 className="text-xl font-bold text-blue-900 mb-6 text-center">Inquiry Form</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Parent's Name" className="w-full px-5 py-3 rounded-xl bg-slate-100 border-none text-sm focus:ring-2 focus:ring-amber-500" />
                <input type="email" placeholder="Email Address" className="w-full px-5 py-3 rounded-xl bg-slate-100 border-none text-sm focus:ring-2 focus:ring-amber-500" />
                <select className="w-full px-5 py-3 rounded-xl bg-slate-100 border-none text-sm text-slate-500 focus:ring-2 focus:ring-amber-500">
                  <option>Select Class of Interest</option>
                  <option>Play School</option>
                  <option>Primary</option>
                  <option>Secondary</option>
                </select>
                <button className="w-full py-4 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition-all">Submit Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
