import { motion } from 'motion/react';
import { Check, QrCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const packs = [
  {
    name: "Starter Pack",
    price: "₹3000",
    amount: "3000",
    features: [
      "One monthly pack",
      "Video editing",
      "Thumbnail editing only"
    ]
  },
  {
    name: "Growth Pack",
    price: "₹6000",
    amount: "6000",
    features: [
      "One monthly pack",
      "Video editing",
      "Thumbnail editing",
      "Title & Description"
    ],
    popular: true
  },
  {
    name: "Pro Pack",
    price: "₹9000",
    amount: "9000",
    features: [
      "Monthly pack",
      "Full channel management",
      "Video & Thumbnail editing",
      "Title & Description"
    ]
  }
];

export default function Pricing() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const handleBook = (packName: string) => {
    let selectedText = '₹3,000 - Editing (30 Videos + 30 Thumbnails)';
    if (packName === 'Growth Pack') selectedText = '₹6,000 - Editing (30 Videos + 30 Thumbnails + Title & Description)';
    if (packName === 'Pro Pack') selectedText = '₹9,000 - Full Channel Management (1 Month)';

    if (user) {
      navigate('/dashboard', { state: { selectedPack: selectedText } });
    } else {
      navigate('/login', { state: { selectedPack: selectedText } });
    }
  };

  return (
    <section className="py-24 bg-zinc-950/50" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase italic mb-4">
            Editing <span className="text-theme-accent text-glow">Packs</span>
          </h2>
          <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-4">
            Create an account to book your pack and get started
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packs.map((pack, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => handleBook(pack.name)}
              className={`p-8 theme-border relative flex flex-col cursor-pointer transition-colors hover:bg-zinc-900/60 ${pack.popular ? 'bg-zinc-900/80 scale-105 !border-theme-primary z-10' : 'bg-transparent overflow-hidden'}`}
            >
              {pack.popular && (
                <div className="absolute top-0 right-0 bg-theme-accent text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-display font-bold uppercase italic mb-2">{pack.name}</h3>
              <div className="text-4xl font-display font-bold text-theme-primary mb-8">{pack.price}</div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {pack.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-sm text-zinc-400">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${pack.popular ? 'text-theme-accent' : 'text-theme-primary'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={(e) => { e.stopPropagation(); handleBook(pack.name); }}
                className={`inline-flex items-center justify-center w-full py-4 text-sm font-bold uppercase tracking-widest transition-all cursor-pointer ${pack.popular ? 'bg-theme-primary text-white box-glow hover:scale-105' : 'border border-white/20 text-white hover:bg-white/5 hover:border-theme-accent'}`}
              >
                Book {pack.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
