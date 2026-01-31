import React, { useState } from 'react';
import { Search, Filter, Clock, Star, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const Training: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { courses } = useData();

  const categories = ['All', 'Development', 'Design', 'Data', 'Security'];
  
  const filteredCourses = courses.filter(course => {
      const matchesCategory = filter === 'All' || course.category === filter;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            course.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-20 pb-20 px-6 bg-grid">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-12">
            <div className="bg-surface/50 border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden group">
                 {/* Animated BG */}
                 <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/30 transition-all duration-1000"></div>
                 <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>
                 
                 <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-bold rounded animate-pulse">LIVE NOW</span>
                        <span className="text-gray-400 text-sm">New cohort starting soon</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                        Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">Future of Tech</span>
                    </h1>
                    
                    {/* Search Bar */}
                    <div className="max-w-2xl relative">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="text-gray-500" size={20} />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Search for skills (e.g. React, Python, Figma)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-background border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors shadow-lg"
                        />
                        <button className="absolute right-2 top-2 bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-bold transition-colors">
                            Search
                        </button>
                    </div>
                 </div>
            </div>
        </div>

        {/* Filters */}
        <div className="max-w-7xl mx-auto mb-8 flex flex-wrap gap-4 items-center">
            <div className="flex bg-surface p-1 rounded-xl border border-white/5">
                {categories.map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === cat ? 'bg-white/10 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <div className="ml-auto flex items-center gap-2 text-gray-400 text-sm">
                <span>Sort by: Popularity</span>
                <Filter size={16} />
            </div>
        </div>

        {/* Course Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
                <Link to={`/training/${course.id}`} key={course.id} className="block h-full">
                    <div className="glass-card glass rounded-2xl overflow-hidden group cursor-pointer flex flex-col h-full bg-surface/40">
                        {/* Image Area */}
                        <div className="relative h-48 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-60"></div>
                            <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            
                            <div className="absolute top-4 left-4 z-20 flex gap-2">
                                {course.isBestseller && (
                                    <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-bold rounded backdrop-blur-md border border-accent/20 shadow-[0_0_10px_rgba(0,242,255,0.3)]">Bestseller</span>
                                )}
                                {course.isNew && (
                                    <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs font-bold rounded backdrop-blur-md border border-purple-500/20">New</span>
                                )}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex flex-col flex-grow">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">{course.category}</span>
                                <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                                    <Star size={12} fill="currentColor" />
                                    {course.rating}
                                </div>
                            </div>
                            
                            <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">{course.title}</h3>
                            
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 text-xs text-gray-400">
                                <div className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {course.duration}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Users size={14} />
                                    {course.students}
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    </div>
  );
};

export default Training;