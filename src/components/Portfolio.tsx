import { motion } from 'motion/react';

const servicesList = [
  "Color grading",
  "Photo editing",
  "Thumbnail editing",
  "Video editing"
];

export default function Portfolio() {
  return (
    <section className="py-24" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase italic mb-4">
            Our <span className="text-theme-accent text-glow">Expertise</span>
          </h2>
          <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">
            Specialized digital manipulation services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {servicesList.map((service, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className="p-8 theme-border bg-zinc-900/50 flex flex-col items-center justify-center text-center h-40 hover:bg-zinc-900 transition-colors"
             >
               <h3 className="text-xl md:text-2xl font-display font-bold uppercase italic text-white leading-relaxed">
                 {service}
               </h3>
             </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
