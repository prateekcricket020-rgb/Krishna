import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Mail, Lock, Phone, Eye, EyeOff, User } from 'lucide-react';
import Footer from '../components/Footer';

export default function CustomerLogin() {
  const [loginMethod, setLoginMethod] = useState<'phone' | 'google'>('phone');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState('');
  const [expectedOtp, setExpectedOtp] = useState('');
  const [mockSmsBanner, setMockSmsBanner] = useState('');
  const [isOtpVisible, setIsOtpVisible] = useState(false);
  const [otpError, setOtpError] = useState('');
  
  const { login, updateUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLoginSuccess = (loginEmail: string) => {
    login(loginEmail, 'customer', { name, phone });
    
    if (location.state?.selectedPack) {
      navigate('/dashboard', { state: location.state });
    } else {
      navigate('/dashboard'); // Direct to dashboard instead of home
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');
    
    if (!name || !email || !phone) {
      setOtpError('Please fill in Name, Email, and Mobile Number.');
      return;
    }

    if (loginMethod === 'phone' && phone) {
      if (!showOTP) {
        const digits = phone.replace(/\D/g, '');
        if (!/^[6-9]\d{9}$/.test(digits)) {
          setOtpError('Invalid Indian mobile number.');
          return;
        }

        const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
        setExpectedOtp(generatedOtp);
        setShowOTP(true);
        setMockSmsBanner(`OTP: ${generatedOtp}`);
      } else if (otp === expectedOtp) {
        handleLoginSuccess(email);
      } else {
        setOtpError("Invalid OTP. Please enter the correct code shown.");
      }
    } else if (loginMethod === 'google') {
       handleLoginSuccess(email);
    }
  };

  const startGoogleLogin = () => {
    setLoginMethod('google');
    if (!name || !email || !phone) {
      setOtpError('Please fill all details before continuing with Google.');
      return;
    }
    handleLoginSuccess(email);
  }

  return (
    <div className="min-h-screen bg-deep-black font-sans flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-zinc-900 border border-theme-primary/30 p-8 rounded-2xl shadow-[0_0_50px_rgba(0,102,255,0.1)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-theme-primary/10 blur-3xl rounded-full" />
          
          <div className="flex flex-col items-center mb-8 relative z-10">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-theme-primary flex items-center justify-center w-10 h-10 rounded-lg">
                <span className="text-blue-500 font-display font-bold text-xl tracking-tighter">K</span>
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white italic">
                <span className="text-blue-500">Krishna</span> <span className="text-red-500">Editor</span>
              </span>
            </Link>
            <h2 className="text-2xl font-bold uppercase tracking-widest text-white">Login</h2>
            <p className="text-zinc-400 text-sm mt-2">Create profile & continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 relative z-10">
            <div className="space-y-4">
              {mockSmsBanner && showOTP && (
                <div className="bg-theme-primary/10 border border-theme-primary/50 text-blue-400 p-3 rounded-lg text-sm font-medium">
                  {mockSmsBanner}
                </div>
              )}
              
              {!showOTP && (
                <>
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Email ID</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setOtpError(''); }}
                        required 
                        className="w-full bg-black border border-white/10 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-theme-primary transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => { setName(e.target.value); setOtpError(''); }}
                        required 
                        className="w-full bg-black border border-white/10 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-theme-primary transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Mobile Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                      <input 
                        type="tel" 
                        value={phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          if (val.length <= 10) setPhone(val);
                          setOtpError('');
                        }}
                        required 
                        className="w-full bg-black border border-white/10 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-theme-primary transition-colors"
                        placeholder="9876543210"
                      />
                    </div>
                  </div>
                </>
              )}

              {showOTP && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Enter OTP required for {phone}</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input 
                      type={isOtpVisible ? "text" : "password"} 
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value);
                        setOtpError('');
                      }}
                      required 
                      className="w-full bg-black border border-white/10 text-white rounded-lg py-3 pl-10 pr-12 focus:outline-none focus:border-theme-primary transition-colors tracking-widest"
                      placeholder="123456"
                      maxLength={6}
                    />
                    <button 
                      type="button" 
                      onClick={() => setIsOtpVisible(!isOtpVisible)} 
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                    >
                      {isOtpVisible ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
            
            {otpError && (
              <div className="text-red-500 text-xs font-bold bg-red-500/10 p-3 rounded-lg border border-red-500/20 text-center">
                {otpError}
              </div>
            )}

            <button 
              type="submit"
              onClick={() => setLoginMethod('phone')}
              className="w-full py-3 bg-theme-primary text-white font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform box-glow rounded-lg mt-4"
            >
              {showOTP ? 'Verify OTP & Sign In' : 'Get OTP'}
            </button>

            {!showOTP && (
              <>
                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-zinc-800"></div>
                  <span className="flex-shrink-0 mx-4 text-zinc-500 text-xs uppercase tracking-widest font-bold">Or continue with</span>
                  <div className="flex-grow border-t border-zinc-800"></div>
                </div>

                <div className="mb-3">
                  <button 
                    type="button"
                    onClick={startGoogleLogin}
                    className="w-full py-3 bg-white text-black font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-zinc-200 transition-colors rounded-lg flex items-center justify-center gap-2"
                  >
                    Sign in with Google
                  </button>
                </div>
              </>
            )}
            
            {showOTP && (
              <button 
                type="button"
                onClick={() => setShowOTP(false)}
                className="w-full py-3 text-zinc-400 font-bold uppercase tracking-widest text-xs hover:text-white transition-colors mt-2"
              >
                Back to Details
              </button>
            )}
          </form>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
