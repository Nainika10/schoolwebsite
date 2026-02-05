
import React, { useState } from 'react';
import { Course } from '../types';

const coursesData: Course[] = [
  { id: '1', title: 'Advanced Chemistry', instructor: 'Dr. Sarah Smith', category: 'Science', students: 120, image: 'https://picsum.photos/id/101/400/300', description: 'Exploring organic compounds and their reactions in modern biotechnology.' },
  { id: '2', title: 'Modern History', instructor: 'Prof. Mark Wood', category: 'Humanities', students: 85, image: 'https://picsum.photos/id/102/400/300', description: 'A deep dive into the major global events of the 20th and 21st centuries.' },
  { id: '3', title: 'Linear Algebra', instructor: 'Elena Rodriguez', category: 'Mathematics', students: 200, image: 'https://picsum.photos/id/103/400/300', description: 'Foundational mathematics for data science, computer graphics, and engineering.' },
  { id: '4', title: 'UX/UI Design', instructor: 'Alex Chen', category: 'Design', students: 150, image: 'https://picsum.photos/id/104/400/300', description: 'Learn to build intuitive and beautiful digital experiences for the modern web.' },
  { id: '5', title: 'Computer Science 101', instructor: 'Jane Doe', category: 'Technology', students: 300, image: 'https://picsum.photos/id/106/400/300', description: 'The fundamentals of programming, algorithms, and data structures.' },
  { id: '6', title: 'Creative Writing', instructor: 'Oliver Twist', category: 'Humanities', students: 95, image: 'https://picsum.photos/id/107/400/300', description: 'Unleash your imagination and master the craft of storytelling and poetry.' },
];

const Courses: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(coursesData.map(c => c.category)))];

  const filteredCourses = filter === 'All' 
    ? coursesData 
    : coursesData.filter(c => c.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Course Directory</h1>
        <p className="text-slate-600 max-w-2xl">Discover a world of knowledge with our diverse range of subjects. Filter by category to find your perfect match.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
              filter === cat 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map(course => (
          <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
                {course.category}
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
              <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>
              
              <div className="mt-auto space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-indigo-600">
                      {course.instructor.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span>{course.instructor}</span>
                  </div>
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    {course.students}
                  </span>
                </div>
                
                <button className="w-full py-3 bg-slate-50 border border-slate-200 text-indigo-600 font-bold rounded-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
