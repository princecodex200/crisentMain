import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import { 
  Play, CheckCircle, Lock, Clock, Grid, BookOpen, 
  Briefcase, Award, Heart, Settings, Download, ExternalLink,
  Bell, Shield, Mail, User as UserIcon, Camera, Star, Trash2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardPage: React.FC = () => {
  const { user, dashboardData, toggleWishlist } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const { enrolledCourses, projects, wishlist, certificates, stats } = dashboardData;

  // Mock Activity Data (Static for visual)
  const activityData = [
    { name: 'Mon', hours: 2 },
    { name: 'Tue', hours: 4.5 },
    { name: 'Wed', hours: 3 },
    { name: 'Thu', hours: 5 },
    { name: 'Fri', hours: 3.5 },
    { name: 'Sat', hours: 6 },
    { name: 'Sun', hours: 4 },
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Welcome & Stats */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
              <div>
                  <h1 className="text-3xl font-display font-bold text-white mb-2">Welcome back, {user?.name.split(' ')[0]}</h1>
                  <p className="text-gray-400 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                    {stats.streak}-day learning streak — Keep it up!
                  </p>
              </div>
              <div className="text-right hidden md:block">
                  <p className="text-sm text-gray-400 mb-1">Weekly Goal</p>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div className="w-[75%] h-full bg-accent rounded-full shadow-[0_0_10px_#00f2ff]"></div>
                    </div>
                    <span className="text-accent font-bold">75%</span>
                  </div>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-surface rounded-2xl p-6 border border-white/5 relative overflow-hidden group hover:border-primary/30 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Clock size={64} />
                </div>
                <p className="text-gray-400 text-sm mb-1">Hours Learned</p>
                <h3 className="text-3xl font-display font-bold text-white">{stats.hoursLearned}<span className="text-lg text-gray-500 ml-1">h</span></h3>
                <p className="text-green-400 text-xs mt-2 flex items-center gap-1">↑ 12% this week</p>
              </div>
              <div 
                onClick={() => setActiveTab('courses')}
                className="bg-surface rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors cursor-pointer"
              >
                <p className="text-gray-400 text-sm mb-1">Courses In Progress</p>
                <h3 className="text-3xl font-display font-bold text-white">{enrolledCourses.length}</h3>
                <div className="mt-4 w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-primary w-[60%] h-full rounded-full"></div>
                </div>
              </div>
               <div 
                onClick={() => setActiveTab('services')}
                className="bg-surface rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors cursor-pointer"
               >
                <p className="text-gray-400 text-sm mb-1">Active Projects</p>
                <h3 className="text-3xl font-display font-bold text-white">{projects.length}</h3>
                <p className="text-primary text-xs mt-2">View Status</p>
              </div>
              <div 
                onClick={() => setActiveTab('certificates')}
                className="bg-surface rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors cursor-pointer"
               >
                <p className="text-gray-400 text-sm mb-1">Certificates</p>
                <h3 className="text-3xl font-display font-bold text-white">{certificates.length}</h3>
                <span className="text-xs text-primary font-bold mt-2 hover:underline">View All</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Current Course */}
              <div className="glass rounded-2xl p-6 border border-white/5 flex flex-col">
                  <h3 className="text-lg font-bold text-white mb-6">Continue Learning</h3>
                  
                  {enrolledCourses.length > 0 ? (
                      <>
                        <div className="relative aspect-video rounded-xl overflow-hidden mb-6 group cursor-pointer">
                            <img src={enrolledCourses[0].image} alt="Course" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white group-hover:bg-primary group-hover:border-primary transition-all">
                                    <Play fill="currentColor" size={24} />
                                </div>
                            </div>
                            <div className="absolute bottom-4 left-4">
                                <span className="text-xs font-bold bg-primary/80 px-2 py-1 rounded text-white backdrop-blur-sm">RESUME LESSON</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-end mb-2 mt-auto">
                            <div>
                                <h4 className="text-xl font-bold text-white line-clamp-1">{enrolledCourses[0].title}</h4>
                                <p className="text-sm text-gray-400">Next: {enrolledCourses[0].nextLesson}</p>
                            </div>
                            <span className="text-white font-mono font-bold">{enrolledCourses[0].progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden mt-4">
                            <div style={{width: `${enrolledCourses[0].progress}%`}} className="h-full bg-accent rounded-full shadow-[0_0_10px_#00f2ff]"></div>
                        </div>
                      </>
                  ) : (
                      <div className="flex flex-col items-center justify-center h-full text-center py-10">
                          <BookOpen size={48} className="text-gray-600 mb-4" />
                          <p className="text-gray-400 mb-4">No courses enrolled yet.</p>
                          <Link to="/training">
                            <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold">Browse Courses</button>
                          </Link>
                      </div>
                  )}
              </div>

              {/* Activity Chart */}
              <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-lg font-bold text-white mb-6">Learning Activity</h3>
                  <div className="h-[250px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={activityData}>
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                              <Tooltip 
                                  contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                              />
                              <Bar dataKey="hours" fill="#0095ff" radius={[4, 4, 0, 0]} />
                          </BarChart>
                      </ResponsiveContainer>
                  </div>
              </div>
            </div>
          </div>
        );

      case 'courses':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
             <div className="flex justify-between items-center mb-4">
                 <h2 className="text-2xl font-bold text-white">My Courses</h2>
                 <Link to="/training">
                     <button className="text-primary font-bold text-sm hover:underline">+ Browse More</button>
                 </Link>
             </div>
             
             {enrolledCourses.length === 0 ? (
                 <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                     <BookOpen className="mx-auto h-12 w-12 text-gray-500 mb-4" />
                     <h3 className="text-xl font-bold text-white mb-2">Start Learning Today</h3>
                     <p className="text-gray-400 mb-6">Explore our catalog of premium courses.</p>
                     <Link to="/training">
                        <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold">Explore Courses</button>
                     </Link>
                 </div>
             ) : (
                <div className="grid grid-cols-1 gap-6">
                    {enrolledCourses.map((course) => (
                    <div key={course.id} className="glass p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row gap-6 items-center">
                        <div className="w-full md:w-64 h-40 rounded-xl overflow-hidden relative flex-shrink-0">
                            <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/20" />
                        </div>
                        <div className="flex-grow w-full">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-white">{course.title}</h3>
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                <Clock size={14} /> Last accessed {course.lastAccessed}
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                                <span>{course.completedLessons}/{course.totalLessons} Lessons</span>
                                <span>{course.level}</span>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-white">
                                <span>Progress</span>
                                <span>{course.progress}%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div style={{width: `${course.progress}%`}} className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(0,149,255,0.5)]"></div>
                                </div>
                            </div>
                            <div className="mt-6 flex gap-4">
                                <button className="bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-bold text-sm transition-colors">
                                Resume Learning
                                </button>
                                <Link to={`/training/${course.id}`}>
                                    <button className="bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-lg font-bold text-sm transition-colors border border-white/10">
                                        View Details
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
             )}
          </div>
        );

      case 'services':
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-white">My Projects</h2>
                    <Link to="/contact">
                        <button className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-all">
                            + Start New Project
                        </button>
                    </Link>
                </div>
                
                {projects.length === 0 ? (
                    <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                        <Briefcase className="mx-auto h-12 w-12 text-gray-500 mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">No Active Projects</h3>
                        <p className="text-gray-400 mb-6">Ready to build something amazing?</p>
                        <Link to="/contact">
                            <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold">Start a Project</button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {projects.map((project) => (
                            <div key={project.id} className="glass p-6 rounded-2xl border border-white/5">
                                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center overflow-hidden">
                                            <img src={project.image} alt="Project" className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white">{project.title}</h3>
                                            <p className="text-sm text-gray-400">{project.service} • ID: {project.id}</p>
                                        </div>
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                                        project.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                                        project.status === 'Completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                        project.status === 'Pending' ? 'bg-gray-500/10 text-gray-400 border-gray-500/20' :
                                        'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                    }`}>
                                        {project.status}
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-white/5 rounded-xl border border-white/5">
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Start Date</p>
                                        <p className="text-sm text-white font-medium">{project.startDate}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Due Date</p>
                                        <p className="text-sm text-white font-medium">{project.dueDate}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Manager</p>
                                        <p className="text-sm text-white font-medium">{project.manager}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Progress</p>
                                        <p className="text-sm text-white font-medium">{project.progress}%</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-lg text-sm font-bold border border-white/10 transition-colors">
                                        View Timeline
                                    </button>
                                    <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-lg text-sm font-bold border border-white/10 transition-colors">
                                        Files & Assets
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );

      case 'certificates':
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
                <h2 className="text-2xl font-bold text-white mb-4">My Certificates</h2>
                {certificates.length === 0 ? (
                    <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                        <Award className="mx-auto h-12 w-12 text-gray-500 mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">No Certificates Yet</h3>
                        <p className="text-gray-400 mb-6">Complete a course to earn your first certificate.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {certificates.map((cert) => (
                            <div key={cert.id} className="glass p-1 rounded-2xl border border-white/5 group">
                                <div className="bg-surface rounded-xl overflow-hidden relative">
                                    <img src={cert.image} alt={cert.title} className="w-full h-48 object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-lg font-bold text-white mb-1">{cert.title}</h3>
                                        <p className="text-xs text-gray-300">Issued on {cert.date}</p>
                                    </div>
                                </div>
                                <div className="p-4 flex gap-3">
                                    <button className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-bold transition-colors">
                                        <Download size={16} /> Download PDF
                                    </button>
                                    <button className="flex items-center justify-center px-4 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 transition-colors">
                                        <ExternalLink size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );

      case 'wishlist':
          return (
            <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
                <h2 className="text-2xl font-bold text-white mb-4">Saved Courses</h2>
                {wishlist.length === 0 ? (
                    <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                        <Heart className="mx-auto h-12 w-12 text-gray-500 mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">Your wishlist is empty</h3>
                        <p className="text-gray-400 mb-6">Save courses you're interested in for later.</p>
                        <Link to="/training">
                            <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold">Browse Courses</button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {wishlist.map((item) => (
                            <div key={item.id} className="glass rounded-xl overflow-hidden border border-white/5">
                                <div className="h-40 bg-gray-800 relative">
                                    <img src={item.image} className="w-full h-full object-cover" />
                                    <button 
                                        onClick={() => toggleWishlist(item)}
                                        className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-red-500 hover:bg-white hover:text-red-500 transition-all"
                                    >
                                        <Trash2 size={16} fill="currentColor" />
                                    </button>
                                </div>
                                <div className="p-4">
                                    <div className="text-xs font-bold text-primary mb-1">{item.category}</div>
                                    <h3 className="font-bold text-white mb-2">{item.title}</h3>
                                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                                        <span className="flex items-center gap-1"><Star size={12} className="text-yellow-400" fill="currentColor"/> {item.rating}</span>
                                        <span>{item.duration}</span>
                                    </div>
                                    <Link to={`/training/${item.id}`}>
                                        <button className="w-full py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white font-bold text-sm transition-colors">
                                            View Course
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
          );

      case 'settings':
        return (
            <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-right duration-300">
                <h2 className="text-2xl font-bold text-white mb-6">Account Settings</h2>
                
                {/* Profile Picture */}
                <div className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-6">
                    <div className="relative">
                        <img src={user?.avatar} alt={user?.name} className="w-20 h-20 rounded-full object-cover border-2 border-primary" />
                        <button className="absolute bottom-0 right-0 p-1.5 bg-primary rounded-full text-white border-2 border-background">
                            <Camera size={14} />
                        </button>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Profile Photo</h3>
                        <p className="text-sm text-gray-400 mb-3">Accepted file types: png, jpg. Max size 2MB</p>
                        <button className="text-primary text-sm font-bold hover:underline">Upload New</button>
                    </div>
                </div>

                {/* Personal Info */}
                <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex justify-between items-center mb-2">
                         <h3 className="text-lg font-bold text-white">Personal Information</h3>
                         <button className="text-sm text-primary font-bold">Edit</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                            <input type="text" value={user?.name} readOnly className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-gray-300 focus:outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                            <input type="email" value={user?.email} readOnly className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-gray-300 focus:outline-none" />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
                     <h3 className="text-lg font-bold text-white mb-2">Notifications</h3>
                     {[
                         { label: 'Course Updates & Announcements', desc: 'Receive emails about new content in your courses.' },
                         { label: 'Project Milestones', desc: 'Get notified when project status changes.' },
                         { label: 'Marketing Newsletter', desc: 'Weekly tech news and discount codes.' }
                     ].map((pref, i) => (
                         <div key={i} className="flex items-center justify-between py-2">
                             <div>
                                 <p className="text-white font-medium">{pref.label}</p>
                                 <p className="text-xs text-gray-400">{pref.desc}</p>
                             </div>
                             <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked={i < 2} />
                                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                             </label>
                         </div>
                     ))}
                </div>

                <div className="flex justify-end gap-4">
                    <button className="px-6 py-2 rounded-lg text-white font-bold hover:bg-white/5 transition-colors">Cancel</button>
                    <button className="px-6 py-2 rounded-lg bg-primary text-white font-bold hover:bg-blue-600 transition-colors shadow-lg">Save Changes</button>
                </div>
            </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-6 bg-grid">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3">
          <div className="glass rounded-2xl p-6 border border-white/5 sticky top-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center overflow-hidden">
                <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`} alt="User" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{user?.name}</h3>
                <span className="text-[10px] text-primary font-bold px-2 py-0.5 bg-primary/10 rounded-full uppercase tracking-wider">Pro Member</span>
              </div>
            </div>

            <nav className="space-y-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: Grid },
                { id: 'courses', label: 'My Courses', icon: BookOpen },
                { id: 'services', label: 'My Projects', icon: Briefcase },
                { id: 'certificates', label: 'Certificates', icon: Award },
                { id: 'wishlist', label: 'Wishlist', icon: Heart },
                { id: 'settings', label: 'Settings', icon: Settings },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                    activeTab === item.id
                      ? 'bg-primary text-white shadow-[0_0_15px_rgba(0,149,255,0.4)]' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-white/10">
                <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-xl p-4 border border-white/5">
                    <p className="text-xs font-bold text-white mb-1">Upgrade to Enterprise</p>
                    <p className="text-[10px] text-gray-400 mb-3">Get unlimited access to all courses and priority support.</p>
                    <button className="w-full py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-gray-200 transition-colors">Upgrade Plan</button>
                </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
             {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;