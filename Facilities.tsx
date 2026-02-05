
import React from 'react';

const Facilities: React.FC = () => {
  const facilities = [
    { title: 'Smart Classrooms', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', desc: 'Digital boards and interactive tools in every room.' },
    { title: 'Science Labs', img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800', desc: 'Fully equipped physics, chemistry, and biology laboratories.' },
    { title: 'Sports Arena', img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800', desc: 'Professional coaching for football, basketball, and athletics.' },
    { title: 'Creative Arts Studio', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800', desc: 'Space for painting, clay modeling, and digital design.' },
    { title: 'Central Library', img: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800', desc: 'Over 10,000 titles including rare academic collections.' },
    { title: 'Safety & Transport', img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800', desc: 'GPS tracked bus fleet and 24/7 CCTV surveillance.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h1 className="text-5xl font-black text-blue-900">Modern Facilities</h1>
        <p className="text-slate-500">We provide state-of-the-art infrastructure to ensure a comfortable and stimulating environment for learning.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {facilities.map((f, i) => (
          <div key={i} className="group relative rounded-[2rem] overflow-hidden shadow-xl aspect-[4/5]">
            <img src={f.img} alt={f.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-0 p-8 text-white space-y-2">
              <h3 className="text-2xl font-black">{f.title}</h3>
              <p className="text-sm text-blue-200 line-clamp-2">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Facilities;
