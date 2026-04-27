import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, Package, LogOut, Upload, Send, ChevronDown, ArrowLeft, User, LayoutDashboard, Check, MoreVertical } from 'lucide-react';
import Footer from '../components/Footer';

export default function CustomerDashboard() {
  const { user, logout, updateUser } = useAuth();
  const { orders, addOrder } = useOrders();
  
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile'>(location.state?.selectedPack ? 'dashboard' : 'profile');
  const [pack, setPack] = useState(location.state?.selectedPack || '₹3,000 - Editing (30 Videos + 30 Thumbnails)');
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Profile editing state
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [isSaved, setIsSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      setEditName(user.name || '');
      setEditEmail(user.email || '');
      setEditPhone(user.phone || '');
    }
  }, [user]);

  const isProfileIncomplete = user ? (!user.email || !user.phone || user.name === user.phone || user.name === (user.email?.split('@')[0] || '')) : false;

  if (!user || user.role !== 'customer') {
    return <Navigate to="/login" replace />;
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName || !editEmail || !editPhone) {
      alert('Please fill out all profile fields to continue.');
      return;
    }
    updateUser({ name: editName, email: editEmail, phone: editPhone });
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      setActiveTab('dashboard');
    }, 1500);
  };

  // Parse amount for QR
  const amountNum = parseInt(pack.split(' - ')[0].replace(/[^\d]/g, ''), 10);
  const qrData = encodeURIComponent(`upi://pay?pa=7302160082@mbk&pn=Krishna Editor&am=${amountNum}&cu=INR`);

  const myOrders = orders.filter(o => o.client === user.email);
  const myActiveOrders = myOrders.filter(o => o.status !== 'COMPLETED' && o.status !== 'REJECTED');
  const myPastOrders = myOrders.filter(o => o.status === 'COMPLETED' || o.status === 'REJECTED');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          if (width > 600 || height > 600) {
            if (width > height) {
              height = Math.round(height * 600 / width);
              width = 600;
            } else {
              width = Math.round(width * 600 / height);
              height = 600;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          setScreenshotUrl(canvas.toDataURL('image/jpeg', 0.6));
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!screenshotUrl) {
      alert("Please upload a payment screenshot.");
      return;
    }
    
    const parts = pack.split(' - ');
    const packPriceRaw = parts[0]; 
    const packDesc = parts[1]; 
    const parsedAmount = parseInt(packPriceRaw.replace(/[^\d]/g, ''), 10);

    addOrder({
      client: user.email,
      pack: packDesc,
      amountText: packPriceRaw,
      amount: parsedAmount,
      screenshotUrl: screenshotUrl,
    });
    
    setPack('₹3,000 - Editing (30 Videos + 30 Thumbnails)');
    setScreenshotUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    
    const text = `Hello Krishna Editor,\n\nI have submitted a new order for ${packDesc}.\nAmount: ${packPriceRaw}\n\nPlease check my dashboard for the screenshot.`;
    window.open(`https://wa.me/917302160082?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-deep-black font-sans flex flex-col">
      <nav className="bg-zinc-900 border-b border-white/10 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link to="/home" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors" title="Back to Home">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link to="/dashboard" className="flex items-center gap-2">
                <div className="bg-theme-primary flex items-center justify-center w-8 h-8 rounded-lg">
                  <span className="text-blue-500 font-display font-bold tracking-tighter">K</span>
                </div>
                <span className="font-display font-bold tracking-tight text-white italic hidden sm:block">
                  <span className="text-blue-500">Krishna</span> <span className="text-red-500">Editor</span>
                </span>
              </Link>
            </div>
            
            <div className="flex items-center gap-6">
               <div className="flex flex-col text-right">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Welcome,</span>
                  <span className="text-sm font-bold text-white">{user.name}</span>
               </div>
               
               <button 
                  onClick={() => setActiveTab('profile')}
                  className="w-10 h-10 rounded-full bg-theme-primary/20 text-theme-primary flex items-center justify-center border border-theme-primary/50 text-xl font-bold uppercase hover:scale-105 transition-transform"
                  title="My Profile"
               >
                  {user.name.charAt(0)}
               </button>
               
               <div className="relative">
                 <button 
                   onClick={() => setIsMenuOpen(!isMenuOpen)} 
                   className="p-2 text-zinc-400 hover:text-white transition-colors"
                 >
                   <MoreVertical className="w-6 h-6" />
                 </button>
                 
                 {isMenuOpen && (
                   <div className="absolute right-0 mt-2 w-48 bg-zinc-800 border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
                     <button 
                       onClick={() => {
                         setActiveTab('dashboard');
                         setIsMenuOpen(false);
                       }} 
                       className="w-full text-left px-4 py-3 text-sm text-white hover:bg-zinc-700 transition-colors border-b border-white/5 flex items-center gap-2"
                     >
                       <LayoutDashboard className="w-4 h-4" /> My Dashboard
                     </button>
                     <button 
                       onClick={logout} 
                       className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-zinc-700 transition-colors flex items-center gap-2"
                     >
                       <LogOut className="w-4 h-4" /> Logout
                     </button>
                   </div>
                 )}
               </div>
            </div>
        </div>
      </nav>

      <div className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-8">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
         >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <h1 className="text-3xl font-display font-bold uppercase italic text-white">
                My <span className="text-theme-primary text-glow">{activeTab === 'dashboard' ? 'Dashboard' : 'Profile'}</span>
              </h1>
            </div>
            
            {activeTab === 'profile' ? (
              <div className="bg-zinc-900 border border-theme-primary/30 rounded-2xl p-6 md:p-8 max-w-2xl shadow-[0_0_30px_rgba(0,102,255,0.05)] mx-auto">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-16 h-16 bg-theme-primary/20 text-theme-primary rounded-full flex items-center justify-center border border-theme-primary/50 text-2xl font-bold uppercase">
                     {user.name.charAt(0)}
                   </div>
                   <div>
                     <h2 className="text-xl font-bold text-white tracking-wide">{user.name}</h2>
                     <p className="text-zinc-500 text-sm">{isProfileIncomplete ? 'Please complete your profile' : 'Customer Account'}</p>
                   </div>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Mobile Number *</label>
                    <input 
                      type="tel" 
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-black border border-white/10 text-white rounded-lg py-3 px-4 focus:outline-none focus:border-theme-primary transition-colors"
                      placeholder="10-digit number"
                      maxLength={10}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full bg-black border border-white/10 text-white rounded-lg py-3 px-4 focus:outline-none focus:border-theme-primary transition-colors"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Email Username *</label>
                    <input 
                      type="email" 
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full bg-black border border-white/10 text-white rounded-lg py-3 px-4 focus:outline-none focus:border-theme-primary transition-colors"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  
                  <div className="pt-4 border-t border-white/10">
                    <button 
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3 bg-theme-primary text-white font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform box-glow rounded-lg flex items-center justify-center gap-2"
                    >
                      {isSaved ? (
                        <><Check className="w-4 h-4" /> Saved Successfully</>
                      ) : (
                        "Save Profile"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
<>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
               <div className="md:col-span-2 bg-zinc-900 border border-theme-primary/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,102,255,0.05)]">
                  <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-2">Create New Order</h2>
                  <p className="text-zinc-400 text-sm mb-6">
                    After making a payment via UPI/Bank transfer, select your selected pack and upload the payment screenshot to initiate processing. 
                    <strong className="text-white block mt-2">IMPORTANT: As soon as you submit, please message us on WhatsApp with the screenshot to activate your project.</strong>
                  </p>
                  
                  <form onSubmit={handleOrderSubmit} className="space-y-4">
                    <div>
                      <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Select Packs</label>
                      <div className="relative mb-4">
                        <select 
                          value={pack}
                          onChange={(e) => setPack(e.target.value)}
                          className="w-full bg-black border border-white/10 text-white rounded-lg py-3 pl-4 pr-10 focus:outline-none focus:border-theme-primary transition-colors appearance-none relative z-10 bg-transparent cursor-pointer"
                        >
                          <option>₹3,000 - Editing (30 Videos + 30 Thumbnails)</option>
                          <option>₹6,000 - Editing (30 Videos + 30 Thumbnails + Title & Description)</option>
                          <option>₹9,000 - Full Channel Management (1 Month)</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none z-0">
                          <ChevronDown className="w-5 h-5 text-zinc-500" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-black border border-white/10 rounded-lg p-4">
                       <h3 className="text-white font-bold mb-2">Scan & Pay via Any UPI App</h3>
                       <p className="text-zinc-400 text-sm mb-4">Amount to pay: <strong className="text-theme-primary">{pack.split(' - ')[0]}</strong></p>
                       <div className="flex flex-col sm:flex-row gap-6 items-center">
                          <div className="bg-white p-2 rounded-lg w-32 h-32 flex items-center justify-center flex-shrink-0">
                              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`} alt="UPI QR Code" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <p className="text-zinc-300 text-sm mb-1">UPI ID:</p>
                            <p className="text-white font-mono bg-zinc-900 px-3 py-2 rounded border border-white/10 mb-2 select-all">7302160082@mbk</p>
                            <p className="text-xs text-zinc-500">Scan this QR code with any UPI app (MobiKwik, PhonePe, GPay, Paytm) to make the payment.</p>
                          </div>
                       </div>
                    </div>

                    <div>
                      <label className="block text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Payment Screenshot</label>
                      <div className="relative">
                        <input 
                          type="file" 
                          accept="image/*"
                          ref={fileInputRef}
                          onChange={handleFileUpload}
                          className="hidden"
                          id="screenshot-upload"
                        />
                        <label 
                          htmlFor="screenshot-upload"
                          className="w-full bg-black border border-dashed border-white/20 text-white rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-theme-primary transition-colors"
                        >
                          <Upload className="w-8 h-8 text-zinc-500 mb-2" />
                          <span className="text-sm font-bold uppercase tracking-widest text-zinc-400">Click to Upload Screenshot</span>
                        </label>
                      </div>
                      {screenshotUrl && (
                        <div className="mt-4 border border-white/10 rounded-lg p-2 bg-black w-48">
                          <img src={screenshotUrl} alt="Preview" className="w-full h-auto rounded" />
                        </div>
                      )}
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3 bg-green-500 text-black font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform box-glow rounded-lg flex items-center justify-center gap-2 mt-2"
                    >
                      <Send className="w-4 h-4" /> Submit & Send to WhatsApp
                    </button>
                  </form>
               </div>
               
               <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
                 <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex flex-col items-center text-center">
                    <h3 className="text-green-500 font-bold uppercase tracking-widest mb-2">Next Step: WhatsApp</h3>
                    <p className="text-xs text-zinc-300 mb-4">Message us so we can verify your payment and start your project immediately.</p>
                    <a href="https://wa.me/917302160082" target="_blank" rel="noreferrer" className="px-4 py-2 bg-green-500 text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-green-400 transition-colors">Message on WhatsApp</a>
                 </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-theme-primary/10 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-theme-primary" />
                        </div>
                        <h2 className="text-xl font-bold uppercase tracking-widest text-white">Active Orders</h2>
                    </div>
                    {myActiveOrders.length === 0 ? (
                      <div className="bg-black/50 border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center h-32 text-center">
                          <p className="text-zinc-400 text-sm mb-2">No active orders right now.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {myActiveOrders.map(order => (
                          <div key={order.id} className="bg-black/50 border border-white/5 rounded-xl p-4 flex justify-between items-center">
                            <div>
                               <p className="text-xs text-theme-primary font-bold tracking-widest uppercase mb-1">{order.pack}</p>
                               <p className="text-white font-medium">{order.id} - {order.amountText}</p>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-widest ${
                              order.status === 'SUCCESS' || order.status === 'COMPLETED' ? 'bg-green-500/10 text-green-500' :
                              order.status === 'REJECTED' ? 'bg-red-500/10 text-red-500' :
                              order.status === 'IN PROGRESS' ? 'bg-blue-500/10 text-blue-500' :
                              'bg-yellow-500/10 text-yellow-500'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                </div>

                <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-theme-primary/10 rounded-lg flex items-center justify-center">
                            <Clock className="w-5 h-5 text-theme-primary" />
                        </div>
                        <h2 className="text-xl font-bold uppercase tracking-widest text-white">Order History</h2>
                    </div>
                    {myPastOrders.length === 0 ? (
                      <div className="bg-black/50 border border-white/5 rounded-xl p-4 flex items-center justify-center h-32 text-center">
                          <p className="text-zinc-500 text-sm italic">Your past orders will appear here.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {myPastOrders.map(order => (
                          <div key={order.id} className="bg-black/50 border border-white/5 rounded-xl p-4 flex justify-between items-center">
                            <div>
                               <p className="text-xs text-zinc-500 font-bold tracking-widest uppercase mb-1">{order.pack}</p>
                               <p className="text-white font-medium text-sm">{order.id}</p>
                            </div>
                            <span className="text-zinc-400 text-xs">{order.date}</span>
                          </div>
                        ))}
                      </div>
                    )}
                </div>
            </div>
            </>
            )}
         </motion.div>
      </div>
      <Footer />
    </div>
  );
}
