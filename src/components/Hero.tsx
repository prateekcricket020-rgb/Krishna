import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center" id="hero">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-theme-primary/10 to-transparent blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-2/3 bg-gradient-to-tr from-theme-accent/10 to-transparent blur-3xl opacity-30" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-2 mb-4 text-theme-accent">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] font-display text-theme-primary">Premium Realism</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-white uppercase italic">
            <span className="text-blue-500">Krishna</span> <span className="text-red-500">Editor</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed mx-auto">
            Transform your professional coaching with high-end digital manipulation, 
            precision retouching, and cinematic color grading.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
            <Link 
              to="/dashboard"
              className="inline-flex items-center justify-center px-8 py-4 bg-theme-primary text-white font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform box-glow"
            >
              My Dashboard <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <a 
              href="#portfolio" 
              className="inline-flex items-center justify-center px-8 py-4 border border-theme-accent/50 text-theme-accent font-bold uppercase tracking-widest text-sm hover:bg-theme-accent/10 transition-colors"
            >
              View Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
