import { Facebook, Youtube, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <a href="https://youtube.com/@krishnaminivlogg?si=UhVZ5VPpgTY2HUvm" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center md:items-start gap-4 hover:opacity-80 transition-opacity">
            <div className="flex items-center gap-3">
              <div className="bg-theme-primary flex items-center justify-center w-8 h-8 rounded-lg">
                <span className="text-blue-500 font-display font-bold text-sm tracking-tighter">K</span>
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white italic">
                <span className="text-blue-500">Krishna</span> <span className="text-red-500">Editor</span>
              </span>
            </div>
            <p className="text-zinc-600 text-xs uppercase tracking-widest text-center md:text-left">
              Copyright © {currentYear} Krishna Editor. All rights reserved. <br className="md:hidden" />
              <span className="hidden md:inline mr-2"></span> 
              Designed for high-end digital art.
            </p>
          </a>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://wa.me/917302160082" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#25D366] transition-colors flex items-center gap-2 group">
              <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="sr-only">WhatsApp</span>
            </a>
            <a href="https://www.facebook.com/share/1Kwo8qPTdC/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#1877F2] transition-colors flex items-center gap-2 group">
              <Facebook className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="sr-only">Facebook</span>
            </a>
            <a href="https://youtube.com/@krishnaminivlogg?si=UhVZ5VPpgTY2HUvm" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#FF0000] transition-colors flex items-center gap-2 group">
              <Youtube className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="sr-only">YouTube</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
