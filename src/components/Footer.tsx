import { motion } from 'motion/react';
import { Github, Facebook, MessageCircle } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/10 mt-12 bg-slate-900/50 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Location</span>
              <span className="text-sm font-medium text-white/80">Khulna, Bangladesh</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Email</span>
              <span className="text-sm font-medium text-white/80">abdullahhasib271@gmail.com</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Socials</span>
              <div className="flex gap-4">
                {[
                  { icon: Github, href: "#" },
                  { icon: Facebook, href: "https://www.facebook.com/share/1CFjFJ1nmm/" },
                  { icon: MessageCircle, href: "https://wa.me/qr/5LF2G4H7CYMEC1" },
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-white/20 hover:text-white transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">
              © {currentYear} Abdullah Al Hasib — Design & Dev
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
