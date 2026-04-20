import { motion } from 'motion/react';
import { ArrowRight, Github, Facebook, MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section id="about" className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass text-blue-300 text-xs font-bold uppercase tracking-widest w-fit"
          >
            Available for work
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl font-display font-extrabold leading-[0.9] tracking-tight mb-2">
            Abdullah <br />
            <span className="text-gradient">Al Hasib</span>
          </h1>
          
          <p className="text-lg text-white/70 max-w-sm leading-relaxed">
            I am a Creative Developer crafting high-performance digital experiences through minimalist design and modern engineering solutions.
          </p>

          <div className="flex flex-wrap gap-4 mt-4 mb-2">
            <a 
              href="#work"
              className="px-8 py-3 rounded-full bg-white text-black font-bold flex items-center gap-2 hover:bg-blue-100 transition-colors"
            >
              View My Work
              <ArrowRight className="w-5 h-5" />
            </a>
            <div className="flex gap-4 items-center pl-4">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-blue-500" />
                <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-purple-500" />
                <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-pink-500" />
              </div>
              <span className="text-sm text-white/50 tracking-tight">Trusted by 20+ startups</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {[
              { icon: Github, href: "#" },
              { icon: Facebook, href: "https://www.facebook.com/share/1CFjFJ1nmm/" },
              { icon: MessageCircle, href: "https://wa.me/qr/5LF2G4H7CYMEC1" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -5 }}
                className="text-white/40 hover:text-white transition-colors"
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: false }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          className="relative hidden md:block"
        >
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Geometric Shapes */}
            <div className="absolute -top-10 -right-10 w-32 h-32 border border-brand/20 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-brand/10 rounded-2xl animate-[spin_15s_linear_infinite_reverse]" />
            
            <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
              <img 
                src="/hasib-avatar.jpg" 
                alt="Abdullah Al Hasib"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://api.dicebear.com/7.x/avataaars/png?seed=Abdullah_Hasib&beardProbability=100&facialHair=beardMajestic&facialHairColor=2c1b18&top=shortHair&topColor=2c1b18&clothing=shirtVNeck&clothesColor=91223a&backgroundColor=0f172a";
                }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>

            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-white/10 shadow-xl z-20">
              <p className="text-3xl font-display font-black text-brand line-height-none">5+</p>
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mt-1">
                Successfully<br />Done Projects
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
