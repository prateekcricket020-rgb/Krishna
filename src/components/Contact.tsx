import { motion } from 'motion/react';
import { MessageSquare, MapPin, Mail, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24" id="contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase italic mb-8">
            Let's Create <br />
            <span className="text-theme-accent text-glow">Masterpiece</span>
          </h2>
          
          <p className="text-zinc-400 mb-16 leading-relaxed max-w-2xl mx-auto">
            Ready to take your content to the next level? Get in touch with us. We offer professional consultation for large commercial projects via WhatsApp.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-2xl mx-auto">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-theme-primary/10 border border-theme-primary/30 rounded-lg flex items-center justify-center">
                <MapPin className="w-8 h-8 text-theme-primary" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-2">Our Studio</h4>
                <p className="text-zinc-200">Nagla Lallu, Post Dhanua: Jaswant Nagar, Etawah.</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-theme-primary/10 border border-theme-primary/30 rounded-lg flex items-center justify-center">
                <Phone className="w-8 h-8 text-theme-primary" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-2">WhatsApp</h4>
                <p className="text-zinc-200 tracking-wider">+91 73021 60082</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <a 
              href="https://wa.me/917302160082"
              target="_blank"
              rel="noreferrer"
              className="inline-flex py-4 px-10 bg-green-600 text-white font-bold uppercase tracking-widest text-sm hover:bg-green-500 transition-all shadow-[0_0_20px_rgba(22,163,74,0.4)] items-center justify-center gap-3 rounded-sm hover:-translate-y-1"
            >
              <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
