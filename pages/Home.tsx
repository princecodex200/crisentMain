import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, GraduationCap, Globe, Palette, Zap, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 pt-20">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-grid">
            <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px]" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-hero-glow opacity-30 blur-[100px]" />
        </div>

        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col gap-8 z-10"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-xs font-bold text-primary-glow uppercase tracking-wider">Now Enrolling for 2024</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight text-white">
                    Building the <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">Future of Tech</span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
                    Premium software development and elite training for the next generation of innovators. We bridge the gap between concept and reality.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                    <Link to="/services">
                        <button className="h-12 px-8 rounded-lg bg-primary text-white font-bold hover:bg-blue-600 transition-all shadow-[0_0_20px_rgba(0,149,255,0.4)] flex items-center gap-2 group">
                            Our Services
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                    <Link to="/training">
                        <button className="h-12 px-8 rounded-lg border border-white/10 bg-white/5 text-white font-bold hover:bg-white/10 transition-all backdrop-blur-sm">
                            View Courses
                        </button>
                    </Link>
                </div>
            </motion.div>

            {/* 3D Visual Content */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative h-[500px] w-full flex items-center justify-center lg:justify-end"
            >
                {/* Abstract Glass Card Stack */}
                <div className="relative w-80 h-96 animate-float">
                     {/* Back Card */}
                     <div className="absolute top-0 right-[-20px] w-full h-full rounded-2xl bg-gradient-to-br from-surface to-black border border-white/5 rotate-6 opacity-60"></div>
                     {/* Middle Card */}
                     <div className="absolute top-4 right-[-10px] w-full h-full rounded-2xl bg-gradient-to-br from-surface to-black border border-white/10 rotate-3 opacity-80 shadow-2xl"></div>
                     
                     {/* Front Card (Active) */}
                     <div className="absolute top-8 right-0 w-full h-full rounded-2xl glass border border-white/10 p-6 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
                        
                        <div className="flex justify-between items-start">
                            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                                <Code size={24} />
                            </div>
                            <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold border border-green-500/20">
                                Active
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full w-3/4 bg-primary rounded-full shadow-[0_0_10px_#0095ff]" />
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">System Status</span>
                                <span className="text-white font-mono">98.9%</span>
                            </div>
                            <div className="p-4 rounded-xl bg-black/40 border border-white/5 backdrop-blur-sm">
                                <p className="text-xs text-gray-500 mb-2">Deploying to Production...</p>
                                <div className="font-mono text-xs text-green-400">
                                    {">"} git push origin main<br/>
                                    {">"} build success (1.2s)<br/>
                                    {">"} optimized
                                </div>
                            </div>
                        </div>
                     </div>

                     {/* Floating Badge */}
                     <div className="absolute -bottom-10 -left-10 glass p-4 rounded-xl border border-white/10 flex items-center gap-3 animate-pulse-slow z-30">
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                            <Zap size={20} fill="currentColor" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Performance</p>
                            <p className="text-white font-bold text-lg">100ms</p>
                        </div>
                     </div>
                </div>
            </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-white/5 bg-surfaceHighlight/30 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5"></div>
          <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                      { label: 'Enterprise Clients', value: '50+' },
                      { label: 'Students Trained', value: '2k+' },
                      { label: 'Success Rate', value: '98%' },
                      { label: 'Projects Shipped', value: '150+' },
                  ].map((stat, i) => (
                      <div key={i} className="flex flex-col gap-1 border-l-2 border-primary/30 pl-6">
                          <span className="text-4xl font-display font-bold text-white tracking-tight">{stat.value}</span>
                          <span className="text-xs uppercase tracking-widest text-gray-400">{stat.label}</span>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6 bg-surface relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                <div className="max-w-2xl">
                    <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block">Our Expertise</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Engineering Excellence</h2>
                    <p className="text-gray-400 text-lg">Interactive services designed for scale and performance.</p>
                </div>
                <Link to="/services" className="text-primary font-bold hover:text-white transition-colors flex items-center gap-2 group">
                    Explore all services 
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { icon: <Code size={32} />, title: 'Web & App Development', desc: 'We create modern websites and mobile apps that don’t just look good, they work smoothly, load fast, and help your business grow online.' },
                    { icon: <GraduationCap size={32} />, title: 'Tech Training & Mentorship', desc: 'We teach practical tech skills, from coding to product design, and guide you step-by-step so you can confidently build real projects.' },
                    { icon: <Palette size={32} />, title: 'Brand Design', desc: 'We create logos, colors, and visual styles that make your business look professional, unique, and easy to remember.' },
                ].map((service, index) => (
                    <motion.div 
                        key={index}
                        whileHover={{ y: -5 }}
                        className="glass-card glass p-8 rounded-2xl flex flex-col gap-6 group cursor-pointer bg-gradient-to-br from-white/5 to-transparent"
                    >
                        <div className="w-14 h-14 rounded-xl bg-surface border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shadow-lg">
                            {service.icon}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{service.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Academy Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block">The Academy</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Learn from the Best</h2>
                    <p className="text-gray-400 text-lg mb-8">
                        Master in-demand skills with our hands-on courses designed by industry veterans. From zero to hero in Full Stack, Design, and Data.
                    </p>
                    
                    <div className="space-y-4 mb-8">
                        {['Live Mentorship', 'Real-world Projects', 'Career Support'].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <span className="text-white font-medium">{item}</span>
                            </div>
                        ))}
                    </div>

                    <Link to="/training">
                        <button className="bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                            Browse Courses
                        </button>
                    </Link>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                     <Link to="/training/1" className="glass p-4 rounded-2xl border border-white/10 flex gap-4 items-center hover:bg-white/5 transition-colors cursor-pointer">
                        <img src="https://picsum.photos/seed/react/100/100" alt="React" className="w-20 h-20 rounded-lg object-cover" />
                        <div>
                            <div className="flex gap-2 mb-1">
                                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">DEV</span>
                                <span className="text-xs font-bold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded">4.9 ★</span>
                            </div>
                            <h4 className="font-bold text-white">Full Stack React Mastery</h4>
                            <p className="text-sm text-gray-400">12 Weeks • Intermediate</p>
                        </div>
                     </Link>
                     <Link to="/training/2" className="glass p-4 rounded-2xl border border-white/10 flex gap-4 items-center opacity-80 translate-x-4 hover:bg-white/5 transition-colors cursor-pointer">
                        <img src="https://picsum.photos/seed/uiux/100/100" alt="Design" className="w-20 h-20 rounded-lg object-cover" />
                        <div>
                            <div className="flex gap-2 mb-1">
                                <span className="text-xs font-bold text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded">DESIGN</span>
                            </div>
                            <h4 className="font-bold text-white">Advanced UI/UX Systems</h4>
                            <p className="text-sm text-gray-400">8 Weeks • Advanced</p>
                        </div>
                     </Link>
                </div>
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-surface/50 border-y border-white/5">
         <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-white text-center mb-12">Trusted by teams at</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { quote: "Crisent transformed our entire digital infrastructure. Their team is simply world-class.", author: "Elena R.", role: "CTO @ FinWave" },
                    { quote: "The training platform is better than most university degrees. Practical, up-to-date, and rigorous.", author: "Marcus K.", role: "Senior Dev @ TechFlow" },
                    { quote: "We hired Crisent for a branding overhaul and the results exceeded every expectation.", author: "Sarah L.", role: "Founder @ Nova" }
                ].map((t, i) => (
                    <div key={i} className="glass p-8 rounded-2xl border border-white/5 relative">
                        <Quote className="absolute top-6 right-6 text-white/10" size={40} />
                        <p className="text-gray-300 mb-6 relative z-10 leading-relaxed">"{t.quote}"</p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center font-bold text-white">
                                {t.author.charAt(0)}
                            </div>
                            <div>
                                <p className="text-white font-bold text-sm">{t.author}</p>
                                <p className="text-primary text-xs">{t.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10"></div>
        <div className="max-w-3xl flex flex-col gap-8 items-center relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-white">
                Ready to build <br/> the impossible?
            </h2>
            <p className="text-xl text-gray-400">
                Join over 2,000 developers and innovators pushing the boundaries of what's possible with Crisent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                    <button className="h-14 px-10 rounded-xl bg-primary text-white text-lg font-bold hover:bg-blue-600 transition-all shadow-[0_0_30px_rgba(0,149,255,0.4)] hover:shadow-[0_0_50px_rgba(0,149,255,0.6)] hover:scale-105">
                        Start Building Now
                    </button>
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;