import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Menu, X, Flame, Image, Ghost, Users, Zap, Skull, MessageCircle, LogIn, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import CitySwitcher from './CitySwitcher';
import { getCurrentUser, logoutMockUser } from '@/lib/authService';

const navLinks = [
  { to: '/',           label: 'home',       icon: Zap },
  { to: '/katta',      label: 'tea / katta',icon: MessageCircle, accent: 'text-orange-500' },
  { to: '/emergency',  label: 'oh snap',    icon: Flame,  accent: 'text-red-500' },
  { to: '/openworld',  label: 'vibes',      icon: Image,  accent: 'text-blue-500' },
  { to: '/nowhere',    label: 'anon flex',  icon: Ghost,  accent: 'text-purple-500' },
  { to: '/communities',label: 'the squad',  icon: Users,  accent: 'text-green-500' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  // Add custom hover events for the cursor
  useEffect(() => {
    const addHover = () => document.body.classList.add('cursor-hover');
    const removeHover = () => document.body.classList.remove('cursor-hover');
    const interactables = document.querySelectorAll('a, button');
    
    interactables.forEach(el => {
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });
    
    return () => {
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
    };
  });

  const handleLogout = () => {
    logoutMockUser();
    window.location.reload();
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out border-b-4 border-black',
          isScrolled
            ? 'py-2 bg-yellow-400 halftone shadow-[0_8px_0_rgba(10,10,10,1)]'
            : 'py-4 bg-transparent border-transparent'
        )}
      >
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group hover-underline flex-shrink-0">
            <div className="relative transform group-hover:rotate-12 transition-transform">
              <div className="h-10 w-10 border-4 border-black bg-red-500 flex items-center justify-center shadow-[4px_4px_0_rgba(10,10,10,1)] group-hover:shadow-[6px_6px_0_rgba(10,10,10,1)] transition-shadow">
                <Zap className="h-6 w-6 text-yellow-400 fill-yellow-400" />
              </div>
            </div>
            <span className="text-3xl font-bold tracking-widest uppercase text-black ink-shadow-yellow hidden md:inline-block" style={{ fontFamily: "'Bangers', cursive" }}>
              <span className="text-red-600">tr</span>
              <span className="text-blue-600">ix</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 flex-1 justify-center">
            {navLinks.map(({ to, label, icon: Icon, accent }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-1.5 px-2 xl:px-3 py-2 rounded-lg text-sm xl:text-base font-bold border-2 border-transparent transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0_rgba(10,10,10,1)] hover:border-black hover:bg-white',
                  isActive(to)
                    ? 'border-black bg-white shadow-[4px_4px_0_rgba(10,10,10,1)] -translate-y-1'
                    : 'text-black'
                )}
                style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
              >
                <Icon className={cn("h-4 w-4 flex-shrink-0", accent || "text-black")} />
                {label.toLowerCase()}
              </Link>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
            <CitySwitcher />
            
            {user ? (
              <div className="flex items-center gap-3">
                <div className="px-3 py-1.5 border-2 border-black bg-white shadow-[4px_4px_0_rgba(10,10,10,1)] font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {user.handle}
                </div>
                <button onClick={handleLogout} className="p-2 border-2 border-black rounded-lg bg-white hover:bg-red-500 hover:text-white transition-colors" title="Logout">
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="flex items-center gap-2 btn-comic btn-comic-red py-2 px-4 text-sm">
                <LogIn className="h-4 w-4" /> login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <CitySwitcher />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 border-2 border-black rounded-lg bg-yellow-400 shadow-[4px_4px_0_rgba(10,10,10,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          isMobileMenuOpen ? 'visible' : 'invisible'
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300',
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        <div
          className={cn(
            'absolute top-0 left-0 right-0 bg-paper border-b-4 border-black halftone-yellow shadow-xl transition-transform duration-300 ease-out',
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          )}
        >
          <div className="px-4 py-6 space-y-3 mt-16 max-h-[80vh] overflow-y-auto">
            {user && (
              <div className="flex justify-between items-center px-4 py-3 bg-white border-2 border-black shadow-[4px_4px_0_rgba(10,10,10,1)] mb-4">
                <span className="font-bold text-lg">{user.handle}</span>
                <button onClick={handleLogout} className="text-red-500 font-bold uppercase underline">Logout</button>
              </div>
            )}
            {!user && (
              <div className="mb-4">
                <Link to="/auth" className="w-full btn-comic btn-comic-red justify-center text-xl py-3">
                  <LogIn className="h-5 w-5 mr-2" /> login / signup
                </Link>
              </div>
            )}
            
            {navLinks.map(({ to, label, icon: Icon, accent }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-2xl font-bold border-2 border-black shadow-[4px_4px_0_rgba(10,10,10,1)] transition-all duration-200',
                  isActive(to) ? 'bg-red-500 text-white' : 'bg-white text-black hover:bg-yellow-400'
                )}
                style={{ fontFamily: "'Bangers', cursive" }}
              >
                <Icon className={cn("h-6 w-6 flex-shrink-0", isActive(to) ? "text-white" : accent || "text-black")} />
                {label.toLowerCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
