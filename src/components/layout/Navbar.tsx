import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Car, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { ThemeToggle } from '../ui/ThemeToggle';

const navLinks = [
  { name: 'Services', path: '/services' },
  { name: 'Before/After', path: '/before-after' },
  { name: 'Coverage', path: '/coverage' },
  { name: 'Maintenance', path: '/plans' },
  { name: 'Careers', path: '/join-team' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-border",
        isScrolled ? "bg-bg/95 backdrop-blur-md py-4" : "bg-bg py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group font-black text-2xl uppercase tracking-tighter">
          MR. HIGGINS<span className="text-brand">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8 pr-8 border-r border-border">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:text-brand",
                  location.pathname === link.path ? "text-brand" : "text-gray-500"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link 
              to="/book" 
              className="bg-brand text-black px-8 py-3 rounded-[4px] font-black text-[10px] tracking-widest hover:opacity-90 transition-all uppercase"
            >
              BOOK NOW
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button 
            className="text-fg"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg border-b border-border overflow-hidden"
          >
            <div className="px-10 py-12 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path}
                  className="text-2xl font-black uppercase tracking-tighter italic border-b border-border pb-4"
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 space-y-4">
                <Link 
                  to="/book" 
                  className="bg-brand text-black w-full py-5 rounded-[4px] font-black text-center block uppercase tracking-[0.2em]"
                >
                  BOOK NOW
                </Link>
                <a 
                  href="https://wa.me/18764723344" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-center gap-4 text-brand border border-brand/20 py-5 rounded-[4px] font-black uppercase tracking-[0.2em]"
                >
                  <MessageCircle size={20} />
                  WHATSAPP DIRECT
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

