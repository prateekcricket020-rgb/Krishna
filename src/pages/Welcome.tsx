import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, ShieldUser } from 'lucide-react';

export default function Welcome() {
  return (
    <div className="min-h-screen bg-deep-black flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-zinc-900 border border-white/10 rounded-2xl p-8 shadow-2xl flex flex-col items-center"
      >
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-theme-primary flex items-center justify-center w-10 h-10 rounded-lg">
            <span className="text-blue-500 font-display font-bold text-xl tracking-tighter">K</span>
          </div>
          <span className="font-display font-bold text-2xl tracking-widest uppercase italic">
            <span className="text-blue-500">Krishna</span> <span className="text-red-500">Editor</span>
          </span>
        </div>

        <h1 className="text-white font-bold text-xl uppercase tracking-widest mb-8 text-center">Welcome</h1>

        <div className="w-full space-y-4">
          <Link 
            to="/login"
            className="w-full p-4 bg-theme-primary/10 border border-theme-primary/50 text-theme-primary hover:bg-theme-primary hover:text-white rounded-xl flex items-center gap-4 transition-all group"
          >
            <div className="p-3 bg-theme-primary/20 group-hover:bg-white/20 rounded-lg transition-colors">
              <User className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="font-bold uppercase tracking-widest text-sm">Customer Login</p>
              <p className="text-xs opacity-70">Access your dashboard</p>
            </div>
          </Link>

          <Link 
            to="/admin"
            className="w-full p-4 bg-theme-accent/10 border border-theme-accent/50 text-theme-accent hover:bg-theme-accent hover:text-white rounded-xl flex items-center gap-4 transition-all group"
          >
            <div className="p-3 bg-theme-accent/20 group-hover:bg-white/20 rounded-lg transition-colors">
              <ShieldUser className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="font-bold uppercase tracking-widest text-sm">Admin Login</p>
              <p className="text-xs opacity-70">Manage orders and revenue</p>
            </div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
