import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrders, Order } from '../context/OrderContext';
import { Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Users, FileVideo, LogOut, TrendingUp, X, CheckCircle, Image as ImageIcon } from 'lucide-react';
import Footer from '../components/Footer';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { orders, confirmOrder, rejectOrder } = useOrders();
  
  const [modalView, setModalView] = useState<'customers' | 'revenue' | 'projects' | 'manage' | 'view' | null>(null);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  if (!user || user.role !== 'admin') {
    return <Navigate to="/admin" replace />;
  }

  // Derived state from context
  const pendingOrders = orders.filter(o => o.status === 'PENDING');
  const validOrders = orders.filter(o => o.status !== 'PENDING' && o.status !== 'REJECTED');
  const uniqueCustomersMap = new Map();
  validOrders.forEach(o => {
    if (!uniqueCustomersMap.has(o.client)) {
      uniqueCustomersMap.set(o.client, []);
    }
    uniqueCustomersMap.get(o.client).push(o);
  });
  const totalCustomers = uniqueCustomersMap.size;
  const totalRevenue = validOrders.reduce((sum, o) => sum + o.amount, 0);

  const handleConfirmOrder = () => {
    if (activeOrder) {
      confirmOrder(activeOrder.id);
      alert(`Order ${activeOrder.id} Payment Confirmed! Status updated to SUCCESS.`);
      setModalView(null);
      setActiveOrder(null);
    }
  };

  const handleRejectOrder = () => {
    if (activeOrder) {
      rejectOrder(activeOrder.id);
      alert(`Order ${activeOrder.id} Payment Rejected.`);
      setModalView(null);
      setActiveOrder(null);
    }
  };

  const renderModalContent = () => {
    if (modalView === 'customers') {
      const customersList = Array.from(uniqueCustomersMap.entries());
      return (
        <div>
           <h2 className="text-2xl font-bold uppercase tracking-widest text-white mb-6">Total Customers ({totalCustomers})</h2>
           {customersList.length === 0 ? (
             <p className="text-zinc-400">No customers yet.</p>
           ) : (
             <div className="space-y-6">
                {customersList.map(([clientEmail, clientOrders]: [string, Order[]]) => (
                  <div key={clientEmail} className="bg-zinc-900 border border-white/10 p-4 rounded-xl">
                    <h3 className="text-white font-bold text-lg mb-4">{clientEmail}</h3>
                    <div className="space-y-4">
                       {clientOrders.map(order => (
                         <div key={order.id} className="bg-black/50 border border-white/5 p-4 rounded-lg flex items-center justify-between">
                            <div>
                               <p className="text-theme-primary text-xs font-bold uppercase tracking-widest">{order.pack}</p>
                               <p className="text-zinc-300 text-sm mt-1">{order.id} - {order.amountText}</p>
                            </div>
                            {order.screenshotUrl && (
                              <a href={order.screenshotUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">
                                <ImageIcon className="w-4 h-4" /> View Payment
                              </a>
                            )}
                         </div>
                       ))}
                    </div>
                  </div>
                ))}
             </div>
           )}
        </div>
      );
    }

    if (modalView === 'revenue') {
      return (
        <div>
           <h2 className="text-2xl font-bold uppercase tracking-widest text-white mb-6">Revenue Details</h2>
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                  <thead>
                      <tr className="border-b border-white/10 text-zinc-500 text-xs uppercase tracking-widest">
                          <th className="py-3 px-4 font-bold">Date</th>
                          <th className="py-3 px-4 font-bold">Customer</th>
                          <th className="py-3 px-4 font-bold">Pack</th>
                          <th className="py-3 px-4 font-bold text-right">Amount</th>
                      </tr>
                  </thead>
                  <tbody className="text-sm">
                    {validOrders.map(txn => (
                      <tr key={txn.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 px-4 text-zinc-300">{txn.date}</td>
                        <td className="py-4 px-4 text-white">{txn.client}</td>
                        <td className="py-4 px-4 text-theme-primary">{txn.pack}</td>
                        <td className="py-4 px-4 text-green-400 font-bold text-right">{txn.amountText}</td>
                      </tr>
                    ))}
                    {validOrders.length === 0 && (
                       <tr><td colSpan={4} className="py-4 px-4 text-zinc-500 text-center italic">No confirmed revenue yet.</td></tr>
                    )}
                  </tbody>
              </table>
           </div>
        </div>
      );
    }

    if (modalView === 'projects') {
      return (
        <div>
           <h2 className="text-2xl font-bold uppercase tracking-widest text-white mb-6">Pending Projects</h2>
           {pendingOrders.length === 0 ? (
             <p className="text-zinc-400">No pending projects currently. Waiting for new customer orders.</p>
           ) : (
             <div className="space-y-4">
               {pendingOrders.map(proj => (
                 <div key={proj.id} className="bg-black/50 border border-white/10 p-4 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="text-xs text-theme-primary font-bold tracking-widest uppercase mb-1">{proj.pack}</p>
                      <p className="text-white font-medium">{proj.client}</p>
                      <p className="text-zinc-500 text-xs mt-1">Sign-in Account: {proj.client}</p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded text-xs font-bold uppercase tracking-widest">Pending Verification</span>
                 </div>
               ))}
             </div>
           )}
        </div>
      );
    }

    if (modalView === 'manage' && activeOrder) {
      return (
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-widest text-white mb-6">Manage Order {activeOrder.id}</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Customer</p>
                <p className="text-white">{activeOrder.client}</p>
              </div>
              <div>
                 <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Pack</p>
                 <p className="text-theme-primary">{activeOrder.pack}</p>
              </div>
              <div>
                 <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Status</p>
                 <p className="text-yellow-500 font-bold">{activeOrder.status}</p>
              </div>
              <div>
                 <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Amount Formatted</p>
                 <p className="text-green-400 font-bold">{activeOrder.amountText}</p>
              </div>
            </div>

            <div className="border border-white/10 rounded-xl p-4 bg-black/50">
              <p className="text-zinc-400 uppercase tracking-widest text-xs font-bold mb-3 flex items-center gap-2"><ImageIcon className="w-4 h-4"/> Payment Screenshot</p>
              {activeOrder.screenshotUrl ? (
                <img src={activeOrder.screenshotUrl} alt="Payment Screenshot" className="w-full max-w-sm rounded border border-white/10" referrerPolicy="no-referrer" />
              ) : (
                <p className="text-zinc-500 text-sm italic">No screenshot uploaded.</p>
              )}
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
              <button onClick={() => setModalView(null)} className="px-6 py-2 rounded-lg text-sm font-bold uppercase tracking-widest text-zinc-400 hover:bg-white/5 transition-colors">Cancel</button>
              {activeOrder.status === 'PENDING' && (
                <>
                  <button onClick={handleRejectOrder} className="px-6 py-2 bg-red-500/20 text-red-500 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-red-500/30 transition-colors">
                    Reject
                  </button>
                  <button onClick={handleConfirmOrder} className="px-6 py-2 bg-green-500 text-black rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-green-400 transition-colors flex items-center gap-2">
                    <CheckCircle className="w-4 h-4"/> Confirm Payment
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (modalView === 'view' && activeOrder) {
      return (
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-widest text-white mb-6">Order Details {activeOrder.id}</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 text-sm bg-black/30 p-4 rounded-xl border border-white/5">
              <div>
                <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Customer</p>
                <p className="text-white">{activeOrder.client}</p>
              </div>
              <div>
                 <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Pack selected</p>
                 <p className="text-theme-primary">{activeOrder.pack}</p>
              </div>
              <div>
                 <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Current Status</p>
                 <p className="text-zinc-300 font-bold">{activeOrder.status}</p>
              </div>
              <div>
                 <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Total Paid</p>
                 <p className="text-green-400 font-bold">{activeOrder.amountText}</p>
              </div>
               <div>
                 <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Order Date</p>
                 <p className="text-zinc-300">{activeOrder.date}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-deep-black font-sans flex flex-col">
      {/* Admin Nav */}
      <nav className="bg-zinc-900 border-b border-theme-accent/30 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-theme-accent flex items-center justify-center w-8 h-8 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                <span className="text-white font-display font-bold tracking-tighter">A</span>
              </div>
              <span className="font-display font-bold tracking-tight text-white italic hidden sm:block uppercase">
                Admin Panel
              </span>
            </Link>
            
            <div className="flex items-center gap-4">
               <span className="text-zinc-400 text-sm">Logged in as <span className="text-theme-accent font-bold">{user.email}</span></span>
               <button 
                  onClick={logout}
                  className="p-2 text-zinc-400 hover:text-white transition-colors"
                  title="Logout"
               >
                  <LogOut className="w-5 h-5" />
               </button>
            </div>
        </div>
      </nav>

      <div className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
         >
            <h1 className="text-3xl font-display font-bold uppercase italic text-white mb-8">Admin <span className="text-theme-accent text-glow">Dashboard</span></h1>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div 
                  className="bg-zinc-900 border border-white/10 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-theme-accent/50 transition-colors"
                  onClick={() => setModalView('customers')}
                >
                    <div className="w-12 h-12 bg-theme-accent/10 rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-theme-accent" />
                    </div>
                    <div>
                        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Total Customers</p>
                        <p className="text-2xl font-bold text-white">{totalCustomers}</p>
                    </div>
                </div>
                <div 
                  className="bg-zinc-900 border border-white/10 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-theme-primary/50 transition-colors"
                  onClick={() => setModalView('projects')}
                >
                    <div className="w-12 h-12 bg-theme-primary/10 rounded-lg flex items-center justify-center">
                        <FileVideo className="w-6 h-6 text-theme-primary" />
                    </div>
                    <div>
                        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Pending Projects</p>
                        <p className="text-2xl font-bold text-white">{pendingOrders.length}</p>
                    </div>
                </div>
                <div 
                  className="bg-zinc-900 border border-white/10 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-green-500/50 transition-colors"
                  onClick={() => setModalView('revenue')}
                >
                    <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Revenue (MTD)</p>
                        <p className="text-2xl font-bold text-white">₹{totalRevenue.toLocaleString('en-IN')}</p>
                    </div>
                </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-6">Recent Orders</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 text-zinc-500 text-xs uppercase tracking-widest">
                                <th className="py-3 px-4 font-bold">Order ID</th>
                                <th className="py-3 px-4 font-bold">Client</th>
                                <th className="py-3 px-4 font-bold">Pack</th>
                                <th className="py-3 px-4 font-bold">Status</th>
                                <th className="py-3 px-4 font-bold">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-8 px-4 text-zinc-500 text-center italic">No orders yet.</td>
                                </tr>
                            )}
                            {orders.map((order) => (
                              <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                  <td className="py-4 px-4 text-zinc-300">{order.id}</td>
                                  <td className="py-4 px-4 text-white font-medium">{order.client}</td>
                                  <td className="py-4 px-4 text-theme-primary">{order.pack}</td>
                                  <td className="py-4 px-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                      order.status === 'SUCCESS' || order.status === 'COMPLETED' ? 'bg-green-500/10 text-green-500' :
                                      order.status === 'REJECTED' ? 'bg-red-500/10 text-red-500' :
                                      order.status === 'IN PROGRESS' ? 'bg-blue-500/10 text-blue-500' :
                                      'bg-yellow-500/10 text-yellow-500'
                                    }`}>
                                      {order.status}
                                    </span>
                                  </td>
                                  <td className="py-4 px-4">
                                     {order.status === 'PENDING' ? (
                                        <button 
                                          onClick={() => { setActiveOrder(order); setModalView('manage'); }}
                                          className="text-theme-accent hover:underline text-xs font-bold uppercase tracking-widest"
                                        >
                                          Manage
                                        </button>
                                     ) : (
                                        <button 
                                          onClick={() => { setActiveOrder(order); setModalView('view'); }}
                                          className="text-zinc-400 hover:text-white hover:underline text-xs font-bold uppercase tracking-widest"
                                        >
                                          View Details
                                        </button>
                                     )}
                                  </td>
                              </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
         </motion.div>
      </div>
      <Footer />

      {/* Modal Overlay */}
      <AnimatePresence>
        {modalView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          >
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-white/20 p-6 md:p-8 rounded-2xl shadow-2xl"
            >
              <button 
                onClick={() => { setModalView(null); setActiveOrder(null); }}
                className="absolute top-4 right-4 p-2 bg-zinc-900 rounded-full text-zinc-400 hover:text-white transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>
              
              {renderModalContent()}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

