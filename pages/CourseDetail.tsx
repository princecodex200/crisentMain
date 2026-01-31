import React, { useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Star, Clock, Users, BookOpen, CheckCircle, PlayCircle, 
  Award, Shield, Calendar, ArrowLeft, Download, ChevronDown, ChevronUp, Lock, Heart 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const CourseDetail: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'reviews'>('overview');
  const [expandedModule, setExpandedModule] = useState<number | null>(0);
  const { isAuthenticated, enrollCourse, toggleWishlist, dashboardData } = useAuth();
  const { courses } = useData();
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch course from DataContext
  const course = courses.find(c => c.id === courseId);

  if (!course) {
      return (
          <div className="min-h-screen pt-32 text-center">
              <h2 className="text-2xl font-bold text-white">Course not found</h2>
              <Link to="/training" className="text-primary hover:underline mt-4 inline-block">Back to Courses</Link>
          </div>
      );
  }

  // Fallback data if modules/instructor missing
  const modules = course.modules || [
      { title: 'Introduction', lessons: 5, duration: '2h' },
      { title: 'Core Concepts', lessons: 10, duration: '4h' }
  ];
  
  const instructor = course.instructor || {
      name: 'Expert Instructor',
      role: 'Senior Developer',
      image: 'https://i.pravatar.cc/150'
  };

  const isEnrolled = dashboardData.enrolledCourses.some(c => c.id === course.id);
  const isWishlisted = dashboardData.wishlist.some(c => c.id === course.id);

  const handleEnroll = () => {
    if (!isAuthenticated) {
        navigate('/login', { state: { from: location } });
    } else {
        if (!isEnrolled) {
            enrollCourse(course);
            setTimeout(() => {
                navigate('/dashboard');
            }, 500);
        } else {
            navigate('/dashboard');
        }
    }
  };

  const handleWishlist = () => {
      if (!isAuthenticated) {
        navigate('/login', { state: { from: location } });
        return;
      }
      toggleWishlist(course);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative px-6 pb-12">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/10 to-transparent -z-10 pointer-events-none" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto">
          <Link to="/training" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft size={20} />
            Back to Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Info */}
            <div className="lg:col-span-2">
              <div className="flex gap-4 mb-4">
                <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded uppercase tracking-wider">
                  {course.level}
                </span>
                {course.isBestseller && (
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Bestseller
                    </span>
                )}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                {course.title}
              </h1>
              
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                {course.description}
              </p>

              <div className="flex flex-wrap gap-6 text-sm text-gray-300 mb-8">
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-primary" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-primary" />
                  {course.students.toLocaleString()} Students
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={18} className="text-primary" />
                  {modules.length} Modules
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-primary" />
                  Last updated: Oct 2024
                </div>
              </div>

              <div className="flex items-center gap-4">
                <img src={instructor.image} alt={instructor.name} className="w-12 h-12 rounded-full border-2 border-primary/20" />
                <div>
                    <p className="text-gray-400 text-xs">Created by</p>
                    <p className="text-white font-bold">{instructor.name}</p>
                    <p className="text-primary text-xs">{instructor.role}</p>
                </div>
              </div>
            </div>

            {/* Sticky Enrollment Card - Desktop */}
            <div className="hidden lg:block relative">
               <div className="sticky top-28">
                 <div className="glass p-6 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                    
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-6 group cursor-pointer bg-black">
                        <img src={course.image} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform">
                                <PlayCircle size={32} fill="rgba(255,255,255,0.2)" />
                            </div>
                        </div>
                        <div className="absolute bottom-3 left-0 right-0 text-center">
                            <span className="text-xs font-bold text-white uppercase tracking-wider drop-shadow-md">Preview Course</span>
                        </div>
                    </div>

                    <div className="flex items-end gap-2 mb-6">
                        <span className="text-4xl font-bold text-white">${course.price}</span>
                        <span className="text-lg text-gray-500 line-through mb-1">${(course.price || 0) * 2}</span>
                    </div>

                    <div className="flex gap-2 mb-4">
                        <button 
                            onClick={handleEnroll}
                            className="flex-1 bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(0,149,255,0.3)] hover:shadow-[0_0_30px_rgba(0,149,255,0.5)] transition-all"
                        >
                            {isEnrolled ? 'Go to Dashboard' : isAuthenticated ? 'Enroll Now' : 'Login to Enroll'}
                        </button>
                        <button 
                            onClick={handleWishlist}
                            className={`px-4 rounded-xl border transition-all flex items-center justify-center ${
                                isWishlisted 
                                ? 'bg-white/10 border-red-500 text-red-500' 
                                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                            }`}
                        >
                            <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
                        </button>
                    </div>
                    
                    <p className="text-center text-xs text-gray-400 mb-6">30-Day Money-Back Guarantee</p>

                    <div className="space-y-3">
                        <p className="text-sm font-bold text-white">This course includes:</p>
                        {[
                            '120+ High-Quality Video Lessons',
                            '8 Real-World Portfolio Projects',
                            'Code Reviews by Senior Devs',
                            'Lifetime Access & Updates',
                            'Certificate of Completion'
                        ].map((feat, i) => (
                            <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                <CheckCircle size={16} className="text-green-400 mt-0.5 shrink-0" />
                                <span>{feat}</span>
                            </div>
                        ))}
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content Tabs */}
      <section className="px-6 pb-20">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                <div className="border-b border-white/10 mb-8 flex gap-8">
                    {['Overview', 'Curriculum', 'Reviews'].map((tab) => (
                        <button 
                            key={tab}
                            onClick={() => setActiveTab(tab.toLowerCase() as any)}
                            className={`pb-4 text-sm font-bold tracking-wide transition-all relative ${activeTab === tab.toLowerCase() ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            {tab}
                            {activeTab === tab.toLowerCase() && (
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary shadow-[0_0_10px_#0095ff]" />
                            )}
                        </button>
                    ))}
                </div>

                {activeTab === 'overview' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="glass p-8 rounded-2xl border border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-4">What you'll learn</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    'Build enterprise-ready full stack applications',
                                    'Master advanced React hooks and patterns',
                                    'Design scalable REST and GraphQL APIs',
                                    'Implement secure authentication with JWT',
                                    'Deploy to AWS with CI/CD pipelines',
                                    'Optimize performance for 100/100 Lighthouse scores'
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-3">
                                        <CheckCircle size={20} className="text-primary mt-0.5 shrink-0" />
                                        <span className="text-gray-300">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4">Requirements</h3>
                            <ul className="list-disc pl-5 space-y-2 text-gray-400">
                                <li>Basic understanding of HTML, CSS, and JavaScript</li>
                                <li>A computer with internet access (Windows, Mac, or Linux)</li>
                                <li>No prior React or Node.js experience required</li>
                            </ul>
                        </div>
                    </div>
                )}

                {activeTab === 'curriculum' && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-gray-400 text-sm">{modules.length} Modules • 63 Lessons • 22h 40m Total Length</p>
                            <button className="text-primary text-sm font-bold hover:underline">Expand All</button>
                        </div>
                        {modules.map((module, i) => (
                            <div key={i} className="glass border border-white/5 rounded-xl overflow-hidden">
                                <button 
                                    onClick={() => setExpandedModule(expandedModule === i ? null : i)}
                                    className="w-full p-5 flex items-center justify-between bg-white/5 hover:bg-white/10 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-gray-500 font-mono text-sm">0{i+1}</span>
                                        <span className="text-white font-bold">{module.title}</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-gray-400">
                                        <span>{module.lessons} lessons</span>
                                        <span>{module.duration}</span>
                                        {expandedModule === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                    </div>
                                </button>
                                {expandedModule === i && (
                                    <div className="p-5 space-y-3 bg-black/20">
                                        {[...Array(3)].map((_, j) => (
                                            <div key={j} className="flex items-center justify-between text-sm group cursor-pointer">
                                                <div className="flex items-center gap-3">
                                                    {isEnrolled ? (
                                                        <PlayCircle size={16} className="text-gray-500 group-hover:text-primary transition-colors" />
                                                    ) : (
                                                        <Lock size={16} className="text-gray-600" />
                                                    )}
                                                    <span className="text-gray-300 group-hover:text-white transition-colors">Introduction to {module.title.split(' ')[0]}</span>
                                                </div>
                                                <span className="text-gray-600">12:30</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {!isEnrolled && (
                            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10 mt-6">
                                <Lock className="mx-auto mb-2 text-gray-400" size={24} />
                                <p className="text-gray-300 font-bold">Enroll to view all lessons</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                         <div className="glass p-8 rounded-2xl border border-white/5 flex items-center gap-8 mb-8">
                            <div className="text-center">
                                <div className="text-5xl font-display font-bold text-white mb-1">4.9</div>
                                <div className="flex gap-1 justify-center text-yellow-400 mb-2">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                                </div>
                                <div className="text-xs text-gray-400">Course Rating</div>
                            </div>
                            <div className="flex-1 space-y-2">
                                {[70, 20, 5, 2, 3].map((pct, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm">
                                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div style={{ width: `${pct}%`}} className="h-full bg-yellow-400 rounded-full" />
                                        </div>
                                        <span className="text-gray-400 w-8 text-right">{pct}%</span>
                                    </div>
                                ))}
                            </div>
                         </div>
                         
                         <div className="space-y-6">
                            {[1, 2].map((_, i) => (
                                <div key={i} className="border-b border-white/5 pb-6">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center font-bold text-white">
                                            {i === 0 ? 'JD' : 'AS'}
                                        </div>
                                        <div>
                                            <p className="text-white font-bold">{i === 0 ? 'John Doe' : 'Alice Smith'}</p>
                                            <p className="text-xs text-gray-500">2 weeks ago</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-300">
                                        This course is absolutely amazing. The way Sarah explains complex topics makes them so easy to understand. I got a job 2 months after finishing!
                                    </p>
                                </div>
                            ))}
                         </div>
                    </div>
                )}

            </div>
            
            {/* Mobile Sticky CTA (visible only on mobile) */}
            <div className="lg:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-white/10 p-4 z-40">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <span className="block text-2xl font-bold text-white">${course.price}</span>
                    </div>
                    <button 
                        onClick={handleEnroll}
                        className="flex-1 bg-primary text-white font-bold py-3 rounded-xl"
                    >
                        {isEnrolled ? 'Go to Dashboard' : 'Enroll Now'}
                    </button>
                </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default CourseDetail;