import { motion } from 'motion/react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../constants';

export function Projects() {
  return (
    <section id="work" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-brand font-bold uppercase tracking-widest text-xs mb-3">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-display font-black">Featured Projects</h2>
          </div>
          <motion.a 
            href="#"
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group"
          >
            View all projects
            <ArrowUpRight className="w-4 h-4 group-hover:text-brand" />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass p-4 rounded-[2.5rem]"
            >
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <a 
                    href={project.link}
                    className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full glass text-[10px] font-bold uppercase tracking-widest text-blue-300">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="px-2 pb-2">
                <h3 className="text-lg font-bold mb-1 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{project.title}</h3>
                <p className="text-white/50 text-xs line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
