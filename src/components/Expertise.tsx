import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { EXPERTISE_DATA } from '../constants';

export function Expertise() {
  return (
    <section id="expertise" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.p 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-brand font-bold uppercase tracking-widest text-xs mb-3"
          >
            My Expertise
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black"
          >
            Capabilities & Specializations
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERTISE_DATA.map((item, i) => {
            const Icon = (LucideIcons as any)[item.icon];
            const direction = i % 3 === 0 ? -50 : i % 3 === 1 ? 50 : 0;
            const yDirection = i % 3 === 2 ? 50 : 0;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: direction, y: yDirection }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="group p-8 rounded-[2.5rem] glass border border-white/5 hover:border-brand/40 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 group-hover:bg-brand transition-colors duration-300">
                  <Icon className="w-7 h-7 text-brand group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
