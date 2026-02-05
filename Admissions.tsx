
import React from 'react';

const Admissions: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
      <section className="text-center space-y-6">
        <div className="inline-block px-6 py-2 rounded-full bg-amber-100 text-amber-700 font-black text-sm uppercase animate-bounce">
          Apply Today for 2024-25
        </div>
        <h1 className="text-6xl font-black text-blue-900">Join the INDUS Family</h1>
        <p className="text-slate-500 text-xl max-w-2xl mx-auto">Discover a world of opportunities. Our admission process is designed to be transparent and student-centric.</p>
      </section>

      <div className="grid md:grid-cols-4 gap-8">
        {[
          { step: '01', title: 'Inquiry', desc: 'Fill out our online inquiry form or visit the campus.' },
          { step: '02', title: 'Visit', desc: 'Book a tour and interact with our teaching staff.' },
          { step: '03', title: 'Application', desc: 'Submit the registration form with necessary documents.' },
          { step: '04', title: 'Interaction', desc: 'A friendly meeting with the child and parents.' },
        ].map((item, i) => (
          <div key={i} className="bg-blue-50 p-8 rounded-[2rem] border-t-4 border-amber-400">
            <span className="text-4xl font-black text-blue-900/10 mb-4 block">{item.step}</span>
            <h3 className="text-xl font-bold text-blue-900 mb-2">{item.title}</h3>
            <p className="text-slate-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-2xl flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-black text-blue-900">Required Documents</h2>
          <ul className="space-y-4 text-slate-600">
            {['Birth Certificate of the child', 'Previous school records (if applicable)', 'Proof of Residence', '6 Passport size photographs', 'Medical fitness certificate'].map((doc, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-[10px] font-bold">✓</div>
                {doc}
              </li>
            ))}
          </ul>
          <button className="bg-blue-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-amber-500 transition-all shadow-xl">Download Prospectus</button>
        </div>
        <div className="flex-1">
          <div className="bg-blue-900 rounded-[2rem] p-10 text-white text-center space-y-4">
            <h3 className="text-2xl font-bold">Registration Fee</h3>
            <p className="text-5xl font-black text-amber-400">₹2,000</p>
            <p className="text-blue-200 text-xs">Non-refundable processing fee</p>
            <hr className="border-blue-800" />
            <p className="text-sm">Includes basic aptitude kit and school guide.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
