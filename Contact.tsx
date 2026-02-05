
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-5xl font-black text-blue-900">Get in Touch</h1>
            <p className="text-slate-500 text-lg">Have questions? We'd love to hear from you. Reach out to us via any of these channels.</p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="bg-amber-100 p-4 rounded-2xl text-amber-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-blue-900 text-xl">Visit Us</h4>
                <p className="text-slate-500">Indus Campus, Sector 12, Academic District, New Delhi - 110001</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-blue-900 text-xl">Email Support</h4>
                <p className="text-slate-500">info@indusschool.edu<br />admissions@indusschool.edu</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">First Name</label>
                <input type="text" className="w-full p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-900" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Last Name</label>
                <input type="text" className="w-full p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-900" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Subject</label>
              <select className="w-full p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-900">
                <option>General Inquiry</option>
                <option>Admission Related</option>
                <option>Faculty Positions</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Message</label>
              <textarea rows={4} className="w-full p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-900"></textarea>
            </div>
            <button className="w-full py-5 bg-blue-900 text-white font-black rounded-2xl hover:bg-amber-500 transition-all shadow-lg">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
