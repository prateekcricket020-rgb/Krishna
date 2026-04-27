import { motion } from 'motion/react';
import { Zap, Clock, ShieldCheck, Cpu } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock availability for urgent projects and instant revisions."
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Industry-leading turnaround times without compromising on quality."
  },
  {
    icon: Cpu,
    title: "AI-Assisted Skills",
    description: "Leveraging cutting-edge AI tools for pixel-perfect selections and masking."
  },
  {
    icon: ShieldCheck,
    title: "Premium Precision",
    description: "Obsessive attention to detail in every stroke, highlight, and shadow."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-black relative" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold uppercase italic mb-4"
          >
            Why Choose <span className="text-theme-accent text-glow">Us</span>
          </motion.h2>
          <p className="text-zinc-500 max-w-2xl mx-auto uppercase tracking-widest text-xs font-bold">
            Redefining the standards of digital visual art
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-zinc-900/40 theme-border hover:bg-zinc-800/60 transition-all group"
            >
              <div className="w-12 h-12 bg-theme-primary/10 border border-theme-primary/30 rounded-lg flex items-center justify-center mb-6 group-hover:bg-theme-primary transition-colors">
                <feature.icon className="w-6 h-6 text-theme-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3 uppercase italic">{feature.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
