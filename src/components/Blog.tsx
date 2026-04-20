import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';
import { BLOG_DATA } from '../constants';

export function Blog() {
  return (
    <section id="blog" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mb-16"
        >
          <p className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-3">Insights</p>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold">Latest Blog</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_DATA.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-[2.5rem] glass border border-white/5 hover:border-blue-400/30 transition-all group"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest px-3 py-1 rounded-full glass">
                  {post.category}
                </span>
                <div className="flex items-center gap-1.5 text-white/40">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-medium">{post.date}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 leading-tight group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                {post.title}
              </h3>
              <p className="text-white/50 text-sm mb-10 leading-relaxed">
                {post.excerpt}
              </p>
              <a 
                href="#"
                className="flex items-center gap-2 text-sm font-bold text-white hover:text-brand transition-colors"
              >
                Read Abstract 
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
