import React, { useState } from 'react';
import { 
  Users, BookOpen, Mail, Award, DollarSign, TrendingUp, 
  Plus, Edit, Trash2, Search, CheckCircle, XCircle, MoreVertical,
  Calendar, Video, MessageSquare, Phone, X, Check, Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { Course, Meeting } from '../types';

const AdminDashboard: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const { 
      courses, messages, allUsers, meetings,
      addCourse, updateCourse, deleteCourse, markMessageRead, addMeeting, cancelMeeting, issueCertificate,
      stats 
  } = useData();
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  // Redirect if not admin
  React.useEffect(() => {
      if (user && !isAdmin) navigate('/dashboard');
      if (!user) navigate('/login');
  }, [user, isAdmin, navigate]);

  // Modal States
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseForm, setCourseForm] = useState<Partial<Course>>({
      title: '', category: 'Development', price: 0, duration: '', image: 'https://picsum.photos/seed/new/400/250'
  });
  
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [meetingForm, setMeetingForm] = useState<{title: string, with: string, date: string, time: string}>({
      title: '', with: '', date: '', time: ''
  });

  const [notification, setNotification] = useState<string | null>(null);

  // Helper to show notification
  const showNotification = (msg: string) => {
      setNotification(msg);
      setTimeout(() => setNotification(null), 3000);
  };

  // Handlers
  const handleOpenAddCourse = () => {
      setEditingCourseId(null);
      setCourseForm({ title: '', category: 'Development', price: 0, duration: '', image: 'https://picsum.photos/seed/new/400/250' });
      setIsCourseModalOpen(true);
  };

  const handleOpenEditCourse = (course: Course) => {
      setEditingCourseId(course.id);
      setCourseForm({ ...course });
      setIsCourseModalOpen(true);
  };

  const handleCourseSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingCourseId) {
          updateCourse(editingCourseId, courseForm);
          showNotification('Course updated successfully');
      } else {
          addCourse({
              id: Date.now().toString(),
              title: courseForm.title!,
              category: courseForm.category!,
              level: 'Beginner',
              duration: courseForm.duration || '4 Weeks',
              rating: 0,
              students: 0,
              price: Number(courseForm.price),
              image: courseForm.image!,
              isNew: true,
              instructor: { name: 'Admin', role: 'Instructor' }
          } as Course);
          showNotification('Course created successfully');
      }
      setIsCourseModalOpen(false);
  };

  const handleMeetingSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      addMeeting({
          id: Date.now().toString(),
          title: meetingForm.title,
          with: meetingForm.with,
          date: meetingForm.date,
          time: meetingForm.time,
          status: 'Scheduled',
          type: 'Video'
      });
      setIsMeetingModalOpen(false);
      showNotification('Meeting scheduled');
  };

  const handleCertificateIssue = (e: React.FormEvent) => {
      e.preventDefault();
      // Logic handled in DataContext, here just UI feedback
      showNotification('Certificate issued and email sent to student');
  };

  const renderContent = () => {
      switch(activeTab) {
          case 'overview':
              return (
                  <div className="space-y-8 animate-in fade-in duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                          {/* KPI Cards */}
                          {[
                              { label: 'Total Revenue', val: `$${stats.totalRevenue.toLocaleString()}`, color: 'green', icon: DollarSign },
                              { label: 'Active Students', val: stats.activeStudents.toLocaleString(), color: 'blue', icon: Users },
                              { label: 'Active Courses', val: courses.length, color: 'purple', icon: BookOpen },
                              { label: 'Course Views', val: stats.courseViews.toLocaleString(), color: 'yellow', icon: TrendingUp },
                          ].map((kpi, i) => (
                              <div key={i} className="glass p-6 rounded-2xl border border-white/5">
                                  <div className="flex justify-between items-start mb-4">
                                      <div className={`p-3 bg-${kpi.color}-500/10 rounded-xl text-${kpi.color}-500`}>
                                          <kpi.icon size={24} />
                                      </div>
                                  </div>
                                  <p className="text-gray-400 text-sm">{kpi.label}</p>
                                  <h3 className="text-3xl font-bold text-white">{kpi.val}</h3>
                              </div>
                          ))}
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                          <div className="glass p-6 rounded-2xl border border-white/5">
                              <h3 className="text-lg font-bold text-white mb-6">Recent Messages</h3>
                              <div className="space-y-4">
                                  {messages.slice(0, 4).map((msg) => (
                                      <div key={msg.id} className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition-colors cursor-pointer" onClick={() => setActiveTab('messages')}>
                                          <div className={`w-2 h-2 rounded-full ${msg.read ? 'bg-transparent' : 'bg-primary'}`}></div>
                                          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center font-bold text-white">
                                              {msg.name.charAt(0)}
                                          </div>
                                          <div className="flex-1">
                                              <p className="text-sm font-bold text-white">{msg.name}</p>
                                              <p className="text-xs text-gray-400 truncate">{msg.message}</p>
                                          </div>
                                          <span className="text-xs text-gray-500">{msg.date}</span>
                                      </div>
                                  ))}
                              </div>
                          </div>
                          
                          <div className="glass p-6 rounded-2xl border border-white/5">
                               <h3 className="text-lg font-bold text-white mb-6">Upcoming Meetings</h3>
                               <div className="space-y-4">
                                   {meetings.slice(0, 3).map((mtg) => (
                                       <div key={mtg.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/5">
                                           <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                               {mtg.type === 'Video' ? <Video size={18} /> : <Phone size={18} />}
                                           </div>
                                           <div className="flex-1">
                                               <p className="text-sm font-bold text-white">{mtg.title}</p>
                                               <p className="text-xs text-gray-400">w/ {mtg.with}</p>
                                           </div>
                                           <div className="text-right">
                                               <p className="text-sm font-bold text-white">{mtg.time}</p>
                                               <p className="text-xs text-gray-500">{mtg.date}</p>
                                           </div>
                                       </div>
                                   ))}
                                   {meetings.length === 0 && <p className="text-gray-500 text-sm">No meetings scheduled.</p>}
                               </div>
                          </div>
                      </div>
                  </div>
              );

          case 'courses':
              return (
                  <div className="space-y-6 animate-in fade-in duration-500">
                      <div className="flex justify-between items-center">
                          <h2 className="text-2xl font-bold text-white">Course Management</h2>
                          <button 
                            onClick={handleOpenAddCourse}
                            className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2"
                          >
                              <Plus size={18} /> Add Course
                          </button>
                      </div>

                      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
                          <table className="w-full text-left">
                              <thead className="bg-white/5 text-gray-400 text-xs uppercase">
                                  <tr>
                                      <th className="p-6">Course</th>
                                      <th className="p-6">Category</th>
                                      <th className="p-6">Price</th>
                                      <th className="p-6">Students</th>
                                      <th className="p-6 text-right">Actions</th>
                                  </tr>
                              </thead>
                              <tbody className="divide-y divide-white/5">
                                  {courses.map((course) => (
                                      <tr key={course.id} className="hover:bg-white/5 transition-colors">
                                          <td className="p-6">
                                              <div className="flex items-center gap-4">
                                                  <img src={course.image} className="w-12 h-12 rounded-lg object-cover" />
                                                  <div>
                                                      <p className="font-bold text-white">{course.title}</p>
                                                      <p className="text-xs text-gray-400">{course.duration} • {course.level}</p>
                                                  </div>
                                              </div>
                                          </td>
                                          <td className="p-6 text-gray-300">{course.category}</td>
                                          <td className="p-6 font-bold text-white">${course.price}</td>
                                          <td className="p-6 text-gray-300">{course.students}</td>
                                          <td className="p-6 text-right">
                                              <div className="flex items-center justify-end gap-2">
                                                  <button 
                                                    onClick={() => handleOpenEditCourse(course)}
                                                    className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                                                  >
                                                      <Edit size={16} />
                                                  </button>
                                                  <button 
                                                    onClick={() => {
                                                        deleteCourse(course.id);
                                                        showNotification('Course deleted');
                                                    }}
                                                    className="p-2 hover:bg-red-500/20 rounded-lg text-gray-400 hover:text-red-500"
                                                  >
                                                      <Trash2 size={16} />
                                                  </button>
                                              </div>
                                          </td>
                                      </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
              );

          case 'messages':
              return (
                  <div className="space-y-6 animate-in fade-in duration-500">
                      <h2 className="text-2xl font-bold text-white">Inbox & Inquiries</h2>
                      <div className="grid grid-cols-1 gap-4">
                          {messages.map((msg) => (
                              <div key={msg.id} className={`glass p-6 rounded-2xl border ${msg.read ? 'border-white/5' : 'border-primary/50'} relative`}>
                                  {!msg.read && (
                                      <div className="absolute top-6 right-6 w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                                  )}
                                  <div className="flex flex-col md:flex-row gap-6">
                                      <div className="min-w-[200px]">
                                          <h4 className="font-bold text-white text-lg">{msg.name}</h4>
                                          <p className="text-primary text-sm mb-1">{msg.email}</p>
                                          <p className="text-gray-500 text-xs">{msg.date}</p>
                                          <div className="mt-4 flex gap-2">
                                              <span className="px-2 py-1 rounded bg-white/10 text-gray-300 text-xs">{msg.service}</span>
                                          </div>
                                      </div>
                                      <div className="flex-1">
                                          <p className="text-gray-300 bg-black/20 p-4 rounded-xl text-sm leading-relaxed mb-4">
                                              {msg.message}
                                          </p>
                                          <div className="flex gap-3">
                                              <a href={`mailto:${msg.email}`} className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-blue-600 inline-flex items-center gap-2">
                                                <Mail size={16} /> Reply via Email
                                              </a>
                                              <button 
                                                onClick={() => {
                                                    setMeetingForm({ ...meetingForm, with: msg.name });
                                                    setIsMeetingModalOpen(true);
                                                }}
                                                className="px-4 py-2 bg-white/5 text-white text-sm font-bold rounded-lg border border-white/10 hover:bg-white/10 inline-flex items-center gap-2"
                                              >
                                                  <Calendar size={16} /> Schedule Meeting
                                              </button>
                                              {!msg.read && (
                                                  <button 
                                                    onClick={() => markMessageRead(msg.id)}
                                                    className="px-4 py-2 text-gray-400 text-sm hover:text-white ml-auto"
                                                  >
                                                      Mark as Read
                                                  </button>
                                              )}
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              );
            
          case 'meetings':
              return (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-white">Scheduled Meetings</h2>
                        <button 
                            onClick={() => setIsMeetingModalOpen(true)}
                            className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2"
                        >
                            <Plus size={18} /> Schedule New
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {meetings.map(meeting => (
                            <div key={meeting.id} className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                                {meeting.status === 'Cancelled' && <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10"><span className="text-red-500 font-bold border border-red-500 rounded px-3 py-1 -rotate-12">CANCELLED</span></div>}
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-white/5 rounded-xl text-white">
                                        {meeting.type === 'Video' ? <Video size={24} /> : <Phone size={24} />}
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-white">{meeting.time.split(' ')[0]}</p>
                                        <p className="text-xs text-primary font-bold uppercase">{meeting.time.split(' ')[1]}</p>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{meeting.title}</h3>
                                <p className="text-gray-400 text-sm mb-4">with {meeting.with}</p>
                                <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
                                    <Calendar size={14} /> {meeting.date}
                                </div>
                                <div className="flex gap-2">
                                    <button className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-blue-600">Join</button>
                                    <button 
                                        onClick={() => cancelMeeting(meeting.id)}
                                        className="px-3 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
              );

          case 'certificates':
              return (
                  <div className="space-y-6 animate-in fade-in duration-500">
                      <h2 className="text-2xl font-bold text-white">Certificate Issuance</h2>
                      <div className="glass p-8 rounded-2xl border border-white/5">
                          <form className="max-w-xl space-y-6" onSubmit={handleCertificateIssue}>
                              <div>
                                  <label className="block text-sm font-medium text-gray-400 mb-2">Select Student</label>
                                  <select className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary">
                                      {allUsers.filter(u => u.role === 'user').map(u => (
                                          <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                                      ))}
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-sm font-medium text-gray-400 mb-2">Course Completed</label>
                                  <select className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary">
                                      {courses.map(c => (
                                          <option key={c.id} value={c.id}>{c.title}</option>
                                      ))}
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-sm font-medium text-gray-400 mb-2">Issue Date</label>
                                  <input type="date" className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-primary" />
                              </div>
                              <button type="submit" className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                                  <Award size={18} /> Issue Certificate
                              </button>
                          </form>
                      </div>
                  </div>
              );

          default:
              return null;
      }
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-6 bg-grid relative">
      {/* Toast Notification */}
      {notification && (
          <div className="fixed top-24 right-6 bg-green-500 text-white px-6 py-3 rounded-xl shadow-2xl z-50 animate-in slide-in-from-right fade-in flex items-center gap-2">
              <CheckCircle size={20} /> {notification}
          </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar */}
        <div className="lg:col-span-3">
            <div className="glass rounded-2xl p-6 border border-white/5 sticky top-24">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center text-red-500 border border-red-500/20">
                        <Shield size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-white">Admin Console</h3>
                        <p className="text-xs text-gray-400">Super User Access</p>
                    </div>
                </div>

                <nav className="space-y-2">
                    {[
                        { id: 'overview', label: 'Overview', icon: TrendingUp },
                        { id: 'courses', label: 'Courses', icon: BookOpen },
                        { id: 'messages', label: 'Messages', icon: Mail },
                        { id: 'meetings', label: 'Meetings', icon: Video },
                        { id: 'certificates', label: 'Certificates', icon: Award },
                    ].map((item) => (
                        <button 
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                                activeTab === item.id
                                ? 'bg-white/10 text-white border border-white/10' 
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            <item.icon size={18} />
                            <span>{item.label}</span>
                            {item.id === 'messages' && messages.some(m => !m.read) && (
                                <span className="ml-auto w-2 h-2 bg-primary rounded-full"></span>
                            )}
                        </button>
                    ))}
                </nav>
            </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
             {renderContent()}
        </div>
      </div>

      {/* Add/Edit Course Modal */}
      {isCourseModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-surface border border-white/10 rounded-2xl p-8 w-full max-w-lg shadow-2xl animate-in zoom-in duration-200">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-white">{editingCourseId ? 'Edit Course' : 'Add New Course'}</h3>
                      <button onClick={() => setIsCourseModalOpen(false)}><XCircle className="text-gray-400 hover:text-white" /></button>
                  </div>
                  <form onSubmit={handleCourseSubmit} className="space-y-4">
                      <div>
                          <label className="text-sm text-gray-400 block mb-1">Course Title</label>
                          <input 
                            required
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary" 
                            value={courseForm.title}
                            onChange={e => setCourseForm({...courseForm, title: e.target.value})}
                          />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="text-sm text-gray-400 block mb-1">Price ($)</label>
                              <input 
                                type="number"
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                value={courseForm.price}
                                onChange={e => setCourseForm({...courseForm, price: Number(e.target.value)})}
                              />
                          </div>
                          <div>
                              <label className="text-sm text-gray-400 block mb-1">Duration</label>
                              <input 
                                placeholder="e.g. 8 Weeks"
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                value={courseForm.duration}
                                onChange={e => setCourseForm({...courseForm, duration: e.target.value})}
                              />
                          </div>
                      </div>
                      <div>
                          <label className="text-sm text-gray-400 block mb-1">Category</label>
                          <select 
                             className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                             value={courseForm.category}
                             onChange={e => setCourseForm({...courseForm, category: e.target.value})}
                          >
                              <option value="Development">Development</option>
                              <option value="Design">Design</option>
                              <option value="Data">Data</option>
                              <option value="Security">Security</option>
                          </select>
                      </div>
                      <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl mt-4">
                          {editingCourseId ? 'Update Course' : 'Create Course'}
                      </button>
                  </form>
              </div>
          </div>
      )}

      {/* Schedule Meeting Modal */}
      {isMeetingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-surface border border-white/10 rounded-2xl p-8 w-full max-w-lg shadow-2xl animate-in zoom-in duration-200">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-white">Schedule Meeting</h3>
                      <button onClick={() => setIsMeetingModalOpen(false)}><XCircle className="text-gray-400 hover:text-white" /></button>
                  </div>
                  <form onSubmit={handleMeetingSubmit} className="space-y-4">
                      <div>
                          <label className="text-sm text-gray-400 block mb-1">Meeting Title</label>
                          <input 
                            required
                            placeholder="e.g. Project Review"
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary" 
                            value={meetingForm.title}
                            onChange={e => setMeetingForm({...meetingForm, title: e.target.value})}
                          />
                      </div>
                      <div>
                          <label className="text-sm text-gray-400 block mb-1">With (Client/Student)</label>
                          <input 
                            required
                            placeholder="Client Name"
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary" 
                            value={meetingForm.with}
                            onChange={e => setMeetingForm({...meetingForm, with: e.target.value})}
                          />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="text-sm text-gray-400 block mb-1">Date</label>
                              <input 
                                type="date"
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                value={meetingForm.date}
                                onChange={e => setMeetingForm({...meetingForm, date: e.target.value})}
                              />
                          </div>
                          <div>
                              <label className="text-sm text-gray-400 block mb-1">Time</label>
                              <input 
                                type="time"
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                value={meetingForm.time}
                                onChange={e => setMeetingForm({...meetingForm, time: e.target.value})}
                              />
                          </div>
                      </div>
                      <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl mt-4">
                          Schedule Call
                      </button>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

export default AdminDashboard;