import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Mail, Lock, ShieldAlert } from 'lucide-react';
import Footer from '../components/Footer';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (email === 'krishnaeditor27@gmail.com' && password === 'KrishnaEditor') {
      login(email, 'admin');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid email or password. Access denied.');
    }
  };

  return (
    <div className="min-h-screen bg-deep-black font-sans flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-zinc-900 border border-theme-accent/30 p-8 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.1)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-theme-accent/10 blur-3xl rounded-full" />
          
          <div className="flex flex-col items-center mb-8 relative z-10">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-theme-primary flex items-center justify-center w-10 h-10 rounded-lg">
                <span className="text-blue-500 font-display font-bold text-xl tracking-tighter">K</span>
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white italic">
                <span className="text-blue-500">Krishna</span> <span className="text-red-500">Editor</span>
              </span>
            </Link>
            <h2 className="text-2xl font-bold uppercase tracking-widest text-white">Admin Portal</h2>
            <p className="text-zinc-400 text-sm mt-2">Secure access for staff only</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 relative z-10">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs p-3 rounded-lg flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" /> {error}
              </div>
            )}
            <div>
              <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                  className="w-full bg-black border border-white/10 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-theme-accent transition-colors"
                  placeholder="admin@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                  className="w-full bg-black border border-white/10 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-theme-accent transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-theme-accent text-white font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(220,38,38,0.4)] rounded-lg mt-4"
            >
              Access Portal
            </button>
          </form>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
