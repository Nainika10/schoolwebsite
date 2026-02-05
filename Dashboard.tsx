
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { StudentStats, PerformanceData } from '../types';

const performanceData: PerformanceData[] = [
  { month: 'Sep', score: 85 },
  { month: 'Oct', score: 78 },
  { month: 'Nov', score: 82 },
  { month: 'Dec', score: 91 },
  { month: 'Jan', score: 88 },
  { month: 'Feb', score: 95 },
];

const stats: StudentStats = {
  attendance: 94,
  gradeAverage: 3.8,
  creditsEarned: 18,
  pendingAssignments: 3
};

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Student Dashboard</h1>
          <p className="text-slate-500">Welcome back, Jordan. Here's your weekly overview.</p>
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-white rounded-xl border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          <div className="flex items-center gap-3 bg-white p-1 pr-4 rounded-full border border-slate-200">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600">JS</div>
            <span className="text-sm font-semibold text-slate-700">Jordan Smith</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Attendance', value: `${stats.attendance}%`, color: 'bg-blue-50 text-blue-600' },
          { label: 'GPA', value: stats.gradeAverage, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'Credits', value: stats.creditsEarned, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Assignments', value: stats.pendingAssignments, color: 'bg-amber-50 text-amber-600' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.label}</p>
            <p className={`text-3xl font-extrabold`}>{item.value}</p>
            <div className="h-1 w-12 rounded-full bg-slate-100 overflow-hidden">
              <div className={`h-full ${item.color.split(' ')[0].replace('bg-', 'bg-opacity-100 bg-')}`} style={{ width: '70%' }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">Performance Over Time</h3>
            <select className="text-xs font-semibold bg-slate-50 border-none rounded-lg px-2 py-1">
              <option>Last 6 Months</option>
              <option>Full Year</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={4} dot={{ r: 6, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar Tasks */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Upcoming Tasks</h3>
            <div className="space-y-4">
              {[
                { title: 'History Essay', date: 'Due Tomorrow', priority: 'High', color: 'text-rose-500 bg-rose-50' },
                { title: 'Math Quiz', date: 'Nov 24', priority: 'Med', color: 'text-indigo-500 bg-indigo-50' },
                { title: 'Chem Lab Report', date: 'Nov 28', priority: 'Low', color: 'text-emerald-500 bg-emerald-50' },
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-pointer p-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className={`w-10 h-10 rounded-xl ${task.color} flex items-center justify-center font-bold text-xs`}>
                    {task.priority[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800">{task.title}</p>
                    <p className="text-xs text-slate-400">{task.date}</p>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-indigo-600 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 text-sm font-bold text-indigo-600 border border-indigo-100 rounded-2xl hover:bg-indigo-50 transition-colors">
              View All Schedule
            </button>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
              <h4 className="font-bold text-lg">Virtual Library</h4>
              <p className="text-indigo-100 text-sm">Access over 50,000 digital books and scientific journals from anywhere.</p>
              <button className="bg-white text-indigo-900 px-6 py-2 rounded-full text-xs font-bold hover:bg-indigo-50 transition-all">
                Access Now
              </button>
            </div>
            <div className="absolute -bottom-4 -right-4 text-8xl opacity-10 group-hover:rotate-12 transition-transform">📚</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
