import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Twitter, Linkedin, Instagram, LogOut, User, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
const logo = new URL('../assets/logo.png', import.meta.url).href;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Academy', path: '/training' },
  ];

  if (isAuthenticated && !isAdmin) {
    navLinks.push({ label: 'Dashboard', path: '/dashboard' });
  }

  if (isAdmin) {
    navLinks.push({ label: 'Admin', path: '/admin' });
  }

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary selection:text-white">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center">
              <img
                src={logo}
                alt="Crisent Logo"
                className="
    w-10 h-10
    transition-all duration-300 ease-out
    filter
    drop-shadow-[0_0_12px_rgba(0,149,255,0.4)]
    group-hover:drop-shadow-[0_0_28px_rgba(0,149,255,0.8)]
    group-hover:scale-105
  "
              />
            </div>

            <span className="font-display font-bold text-xl tracking-tight text-white">
              Crisent
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.path ? 'text-white' : 'text-gray-400'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link to="/login">
                  <button className="text-white hover:text-primary font-medium text-sm transition-colors px-4">
                    Log In
                  </button>
                </Link>
                <Link to="/signup">
                  <button className="bg-primary hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-[0_0_20px_rgba(0,149,255,0.3)] hover:shadow-[0_0_30px_rgba(0,149,255,0.5)] transition-all">
                    Get Started
                  </button>
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to={isAdmin ? "/admin" : "/dashboard"} className="flex items-center gap-2 group">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center overflow-hidden border transition-colors ${isAdmin ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/10 group-hover:border-primary'}`}>
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      <User size={16} className="text-white" />
                    )}
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-lg font-medium text-gray-300 hover:text-primary py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="h-px bg-white/10 my-2" />

            {!isAuthenticated ? (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="w-full bg-white/5 py-3 rounded-lg text-white font-medium mb-2">
                    Log In
                  </button>
                </Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="w-full bg-primary py-3 rounded-lg text-white font-bold">
                    Get Started
                  </button>
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full bg-red-500/10 text-red-400 border border-red-500/20 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <LogOut size={18} /> Logout
              </button>
            )}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-surface mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center justify-center">
                  <img
                    src={logo}
                    alt="Crisent Logo"
                    className="
    w-10 h-10
    transition-all duration-300 ease-out
    filter
    drop-shadow-[0_0_12px_rgba(0,149,255,0.4)]
    group-hover:drop-shadow-[0_0_28px_rgba(0,149,255,0.8)]
    group-hover:scale-105
  "
                  />
                </div>
                <span className="font-display font-bold text-xl text-white">Crisent</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-6">
                Empowering the next generation of tech leaders through premium services and world-class education.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-white mb-4">Services</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-primary cursor-pointer transition-colors">Web Development</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Mobile Apps</li>
                <li className="hover:text-primary cursor-pointer transition-colors">UI/UX Design</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Brand Design</li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-primary cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2024 Crisent Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;