import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, PenTool, Database, Search, ArrowRight, CheckCircle2, Server, Cloud, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Services: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleStartProject = () => {
    if (!isAuthenticated) {
        navigate('/login', { state: { from: { pathname: '/contact' } } });
    } else {
        navigate('/contact');
    }
  };

  const services = [
    { id: 'web', title: 'Web Development', desc: 'Scalable web applications using React, Next.js, and Node.', icon: <Code className="w-8 h-8 text-primary" /> },
    { id: 'app', title: 'Mobile Apps', desc: 'Native and cross-platform mobile solutions for iOS and Android.', icon: <Smartphone className="w-8 h-8 text-accent" /> },
    { id: 'design', title: 'UI/UX Design', desc: 'Immersive digital experiences driven by user research.', icon: <PenTool className="w-8 h-8 text-purple-400" /> },
    { id: 'data', title: 'Data Analysis', desc: 'Turn raw data into actionable insights with ML and AI.', icon: <Database className="w-8 h-8 text-green-400" /> },
    { id: 'cloud', title: 'Cloud Solutions', desc: 'AWS & Azure infrastructure setup and management.', icon: <Cloud className="w-8 h-8 text-blue-400" /> },
    { id: 'sec', title: 'Cybersecurity', desc: 'Penetration testing and security auditing.', icon: <Lock className="w-8 h-8 text-red-400" /> },
  ];

  return (
    <div className="pt-10 bg-grid min-h-screen">
      {/* Header */}
      <section className="px-6 py-20 bg-surface/30 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 mb-6 backdrop-blur-sm">
                Our Expertise
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Future</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                We combine data intelligence, immersive design, and robust engineering to build world-class digital products for startups and enterprises.
            </p>
        </div>
      </section>

      {/* Service Grid */}
      <section className="px-6 py-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
                <motion.div 
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card glass p-8 rounded-2xl border border-white/5 group relative overflow-hidden bg-gradient-to-br from-white/5 to-transparent"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                        {React.cloneElement(service.icon as React.ReactElement, { className: "w-32 h-32 text-white" })}
                    </div>
                    
                    <div className="mb-6 p-4 bg-surface rounded-xl w-fit group-hover:bg-white/10 transition-colors shadow-lg relative z-10">
                        {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 relative z-10">{service.title}</h3>
                    <p className="text-gray-400 mb-8 text-lg relative z-10 leading-relaxed min-h-[60px]">{service.desc}</p>
                    <button onClick={handleStartProject} className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all relative z-10">
                        Start Project <ArrowRight size={18} />
                    </button>
                </motion.div>
            ))}
          </div>
      </section>

      {/* Process Timeline */}
      <section className="px-6 py-20 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-5xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-16 text-center">How We Work</h2>
            
            <div className="relative">
                {/* Line */}
                <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-purple-500 opacity-30"></div>

                {[
                    { step: '01', title: 'Discovery & Strategy', desc: 'We dive deep into your business goals, user needs, and market landscape.' },
                    { step: '02', title: 'Design & Prototyping', desc: 'Creating high-fidelity interactive prototypes to visualize the final product.' },
                    { step: '03', title: 'Agile Development', desc: 'Iterative coding sprints with regular updates and feedback loops.' },
                    { step: '04', title: 'Launch & Scale', desc: 'Rigorous testing followed by a smooth deployment and post-launch support.' },
                ].map((item, idx) => (
                    <div key={idx} className={`relative flex items-center gap-8 mb-16 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                        {/* Dot */}
                        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-14 h-14 rounded-full bg-background border-4 border-surface flex items-center justify-center z-10 shadow-[0_0_20px_rgba(0,149,255,0.3)]">
                            <span className="text-primary font-bold">{item.step}</span>
                        </div>
                        
                        <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                            <div className="glass p-6 rounded-xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1">
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        </div>
                        <div className="hidden md:block w-1/2"></div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Case Study Preview */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
            <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tech/1200/600')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-1000"></div>
                
                <div className="relative z-20 max-w-2xl">
                    <span className="text-accent text-sm font-bold uppercase tracking-wider mb-2 block">Featured Case Study</span>
                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">FinTech Dashboard Redesign</h3>
                    <p className="text-gray-300 text-lg mb-8">
                        We helped a leading neo-bank increase user engagement by 40% through a complete UI/UX overhaul and React Native migration.
                    </p>
                    <div className="flex gap-8 mb-8">
                        <div>
                            <p className="text-3xl font-bold text-white">40%</p>
                            <p className="text-sm text-gray-400">Engagement</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">2.5s</p>
                            <p className="text-sm text-gray-400">Load Time</p>
                        </div>
                    </div>
                    <button className="text-white border-b border-white pb-1 font-bold hover:text-primary hover:border-primary transition-colors">
                        Read Case Study
                    </button>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Services;