import { motion, AnimatePresence } from 'motion/react';
import { MoreVertical, X, User, Shield } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10" id="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="https://youtube.com/@krishnaminivlogg?si=UhVZ5VPpgTY2HUvm" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <motion.div 
              initial={{ rotate: -10, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              className="bg-theme-primary flex items-center justify-center w-10 h-10 rounded-lg shadow-[0_0_15px_rgba(0,102,255,0.5)]"
            >
              <span className="text-blue-500 font-display font-bold text-xl tracking-tighter">K</span>
            </motion.div>
            <span className="text-xl font-display font-bold tracking-tight text-white italic">
              <span className="text-blue-500">Krishna</span> <span className="text-red-500">Editor</span>
            </span>
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-8">
              <a href="#portfolio" className="text-sm font-medium hover:text-theme-accent transition-colors uppercase tracking-widest">Portfolio</a>
              <a href="#services" className="text-sm font-medium hover:text-theme-accent transition-colors uppercase tracking-widest">Services</a>
              <a href="#pricing" className="text-sm font-medium hover:text-theme-accent transition-colors uppercase tracking-widest">Pricing</a>
              <a href="#contact" className="text-sm font-medium hover:text-theme-accent transition-colors uppercase tracking-widest">Contact</a>
            </div>
            
            <div className="flex items-center gap-3 border-l border-white/10 pl-6">
              <Link to="/admin" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-theme-accent/10 transition-all text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-theme-accent">
                <Shield className="w-4 h-4" /> Admin
              </Link>
              <Link to="/login" className="flex items-center gap-2 bg-theme-primary/10 border border-theme-primary/40 px-4 py-2 rounded-lg hover:bg-theme-primary hover:text-white transition-all text-sm font-bold uppercase tracking-widest text-theme-primary">
                <User className="w-4 h-4" /> Login
              </Link>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <Link to="/admin" className="text-zinc-500 hover:text-theme-accent transition-colors">
                 <Shield className="w-5 h-5" />
             </Link>
             <Link to="/login" className="text-theme-primary hover:text-white transition-colors">
                 <User className="w-5 h-5" />
             </Link>
            <button 
              className="text-theme-accent hover:text-white transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="sr-only">Menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <MoreVertical className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/10 bg-black/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col items-center">
              <a href="#portfolio" onClick={() => setIsOpen(false)} className="block text-lg font-medium hover:text-theme-accent transition-colors uppercase tracking-widest text-center w-full py-2">Portfolio</a>
              <a href="#services" onClick={() => setIsOpen(false)} className="block text-lg font-medium hover:text-theme-accent transition-colors uppercase tracking-widest text-center w-full py-2">Services</a>
              <a href="#pricing" onClick={() => setIsOpen(false)} className="block text-lg font-medium hover:text-theme-accent transition-colors uppercase tracking-widest text-center w-full py-2">Pricing</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="block text-lg font-medium hover:text-theme-accent transition-colors uppercase tracking-widest text-center w-full py-2">Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
