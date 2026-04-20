import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../constants';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-3">Feedback</p>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">What Clients <span className="text-gradient">Say</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[2.5rem] relative group border border-white/5 hover:border-blue-400/30 transition-all flex flex-col h-full"
            >
              <div className="absolute top-8 right-10 text-white/5 group-hover:text-blue-400/10 transition-colors">
                <Quote className="w-12 h-12 rotate-180" />
              </div>
              
              <div className="flex-grow">
                <p className="text-white/70 leading-relaxed italic text-lg mb-8 relative z-10">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-white/5 pt-8">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 glass flex items-center justify-center text-blue-400 font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-tight">{testimonial.name}</h4>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest leading-none mt-1">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
