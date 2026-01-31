import React, { useState, useEffect } from 'react';
import { Mail, MapPin, ArrowRight, ArrowLeft, CheckCircle, Lock } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const Contact: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    budget: 30,
    message: '',
    name: '',
    email: ''
  });
  
  const { user, isAuthenticated, addProject } = useAuth();
  const { addMessage } = useData();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // If user is logged in, prefill data
    if (user) {
        setFormData(prev => ({ ...prev, name: user.name, email: user.email }));
    }
  }, [user]);

  const handleServiceSelect = (service: string) => {
    setFormData({ ...formData, service });
  };

  const handleNext = () => {
      // Force login before proceeding past step 1 if you want strict auth
      if (!isAuthenticated) {
         navigate('/login', { state: { from: location } });
         return;
      }
      if(step === 2) {
          // Add to User Dashboard (Project)
          addProject({
              title: `${formData.service} Project`,
              service: formData.service,
              description: formData.message,
              progress: 0,
              status: 'Pending'
          });

          // Add to Admin Dashboard (Global Message/Lead)
          addMessage({
              id: Date.now().toString(),
              name: formData.name,
              email: formData.email,
              service: formData.service,
              budget: formData.budget,
              message: formData.message,
              date: new Date().toLocaleDateString(),
              read: false,
              status: 'New'
          });

          setStep(3);
      } else {
          setStep(step + 1);
      }
  };
  
  const handleBack = () => {
      if(step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center bg-background relative overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 w-full h-full bg-grid opacity-20 pointer-events-none"></div>

        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-5 flex flex-col gap-8">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                        Available for new projects
                    </div>
                    <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">
                        Let's Build <br/> The Future.
                    </h1>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        Partner with Crisent to transform your digital presence. From AI integration to full-stack development.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="glass p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                            <Mail size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">Email Us</p>
                            <p className="text-white font-medium">hello@crisent.tech</p>
                        </div>
                    </div>
                    <div className="glass p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                            <MapPin size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">HQ</p>
                            <p className="text-white font-medium">San Francisco, CA</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                    {[
                        { val: '150+', label: 'Projects' },
                        { val: '24/7', label: 'Support' },
                        { val: '4.9', label: 'Rating' },
                    ].map((s, i) => (
                        <div key={i}>
                            <h3 className="text-2xl font-bold text-white">{s.val}</h3>
                            <p className="text-xs text-gray-500 uppercase mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
                <div className="glass rounded-2xl p-1 shadow-2xl relative">
                    <div className="bg-surface/90 backdrop-blur-xl rounded-xl p-8 min-h-[500px] flex flex-col">
                        
                        {step !== 3 && (
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-xl font-bold text-white">Get a Quote</h3>
                                    <p className="text-sm text-gray-400">Step {step} of 2</p>
                                </div>
                                <div className="flex gap-2">
                                    <div className={`h-1.5 w-8 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-white/10'}`}></div>
                                    <div className={`h-1.5 w-8 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-white/10'}`}></div>
                                </div>
                            </div>
                        )}

                        <form className="flex flex-col gap-6 flex-grow" onSubmit={(e) => e.preventDefault()}>
                            
                            {step === 1 && (
                                <div className="animate-in fade-in slide-in-from-right duration-300">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                        {['Development', 'UI/UX Design', 'Training', 'Consulting'].map((svc) => (
                                            <label key={svc} className={`flex flex-col p-4 rounded-xl border cursor-pointer transition-all ${formData.service === svc ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
                                                <input 
                                                    type="radio" 
                                                    name="service" 
                                                    className="hidden" 
                                                    checked={formData.service === svc}
                                                    onChange={() => handleServiceSelect(svc)}
                                                />
                                                <span className="text-white font-bold text-lg mb-1">{svc}</span>
                                                <span className="text-gray-400 text-xs">Full service solution</span>
                                            </label>
                                        ))}
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <label className="block text-sm font-medium text-gray-300">Estimated Budget</label>
                                            <span className="text-primary font-bold text-sm bg-primary/10 px-2 py-1 rounded">
                                                ${formData.budget}k
                                            </span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="1" 
                                            max="100" 
                                            value={formData.budget}
                                            onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})}
                                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                        />
                                        <div className="flex justify-between text-xs text-gray-500 font-mono">
                                            <span>$1k</span>
                                            <span>$100k+</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="animate-in fade-in slide-in-from-right duration-300 space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                                        <input 
                                            type="text" 
                                            placeholder="John Doe"
                                            className="w-full bg-background border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                                        <input 
                                            type="email" 
                                            placeholder="john@example.com"
                                            className="w-full bg-background border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Project Details</label>
                                        <textarea 
                                            className="w-full bg-background border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary resize-none h-32 transition-colors"
                                            placeholder="Tell us about your goals, timeline, and requirements..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        ></textarea>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="flex flex-col items-center justify-center h-full text-center animate-in zoom-in duration-300">
                                    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-6">
                                        <CheckCircle size={40} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-4">Request Received!</h3>
                                    <p className="text-gray-400 mb-8 max-w-sm">
                                        Thanks {formData.name}, we've received your inquiry about {formData.service}. You can track the status in your Dashboard.
                                    </p>
                                    <div className="flex gap-4">
                                        <Link to="/dashboard">
                                            <button className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-colors shadow-lg">
                                                Go to Dashboard
                                            </button>
                                        </Link>
                                        <Link to="/">
                                            <button className="px-8 py-3 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-colors">
                                                Home
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {step < 3 && (
                                <div className="flex gap-4 pt-4 border-t border-white/10 mt-auto">
                                    {step > 1 && (
                                        <button 
                                            onClick={handleBack}
                                            className="px-6 py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors flex items-center gap-2"
                                        >
                                            <ArrowLeft size={18} /> Back
                                        </button>
                                    )}
                                    <button 
                                        onClick={handleNext}
                                        className="flex-1 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,149,255,0.3)]"
                                    >
                                        {!isAuthenticated && step === 1 ? (
                                            <>Login to Continue <Lock size={16} /></>
                                        ) : (
                                            <>
                                                {step === 2 ? 'Submit Request' : 'Continue to Details'}
                                                {step === 1 && <ArrowRight size={18} />}
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};

export default Contact;