import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Code2, Zap } from 'lucide-react';

export function ExperienceDetailed() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-3 h-3" />
              Innovation Focused
            </div>
            
            <h2 className="text-5xl md:text-6xl font-display font-black leading-tight mb-8">
              Transforming <br />
              <span className="text-gradient">Ideas into Reality</span>
            </h2>
            
            <p className="text-lg text-white/60 leading-relaxed mb-10 max-w-xl">
              I specialize in creating high-performance digital solutions that combine aesthetic excellence with technical robustness. Every project is a journey from a simple spark to a fully functional masterpiece.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2 }}
                className="p-6 rounded-3xl glass border border-white/5"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400">
                  <Code2 className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-white mb-2 uppercase tracking-tight">Humble Skill</h4>
                <p className="text-xs text-white/40 leading-relaxed">
                  A high-performance marketplace platform for digital professionals.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.3 }}
                className="p-6 rounded-3xl glass border border-white/5 shadow-xl shadow-blue-500/5"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 text-purple-400">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-white mb-2 uppercase tracking-tight">SEO Excellence</h4>
                <p className="text-xs text-white/40 leading-relaxed">
                  Data-driven strategies that doubled organic traffic for partners.
                </p>
              </motion.div>
            </div>
            
            <button className="flex items-center gap-2 text-white font-bold group">
              Explore More Projects
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="w-5 h-5 text-blue-400" />
              </motion.div>
            </button>
          </motion.div>
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.8, filter: 'blur(20px)' }}
            whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group">
              <img 
                src="/hasib-avatar.jpg" 
                alt="Hasib Illustration"
                className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://api.dicebear.com/7.x/avataaars/png?seed=Hasib_Innovation&beardProbability=100&facialHair=beardMajestic&facialHairColor=2c1b18&top=shortHair&topColor=2c1b18&clothing=shirtVNeck&clothesColor=91223a&backgroundColor=0f172a";
                }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl border border-white/10 backdrop-blur-xl"
              >
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mb-1">Lead Developer</p>
                <h3 className="text-xl font-display font-black text-white uppercase tracking-tight">Abdullah Al Hasib</h3>
              </motion.div>
            </div>
            
            {/* Background Decorations */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/10 blur-[100px] -z-10 rounded-full" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-purple-500/10 blur-[100px] -z-10 rounded-full" />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
