
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <span className="text-amber-500 font-black uppercase tracking-widest text-xs">Our Heritage</span>
          <h1 className="text-5xl font-black text-blue-900">About INDUS School</h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Founded with a vision to redefine school education, INDUS has grown from a humble beginning to a premier institution. We believe that every child is born with an "Indus" (River) of potential within them, and our role is to let that river flow towards excellence.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-6">
            <div className="space-y-2">
              <p className="text-4xl font-black text-blue-900">20+</p>
              <p className="text-sm font-bold text-slate-400">Years of Experience</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-black text-blue-900">50+</p>
              <p className="text-sm font-bold text-slate-400">Expert Educators</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-amber-400 rounded-[3rem] -rotate-3 -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000" 
            alt="School Heritage" 
            className="rounded-[3rem] shadow-2xl w-full h-[500px] object-cover"
          />
        </div>
      </div>

      <div className="bg-slate-900 rounded-[4rem] p-16 text-white text-center space-y-8">
        <h2 className="text-4xl font-black">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { title: 'Integrity', desc: 'We foster honesty and moral uprightness in every interaction.' },
            { title: 'Innovation', desc: 'Embracing modern technology and creative thinking.' },
            { title: 'Inclusivity', desc: 'A welcoming space for every child regardless of background.' }
          ].map((v, i) => (
            <div key={i} className="space-y-4">
              <div className="w-12 h-12 bg-amber-400 rounded-full mx-auto flex items-center justify-center text-blue-900 font-black">0{i+1}</div>
              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
