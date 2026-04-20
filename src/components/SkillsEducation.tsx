import { motion } from 'motion/react';
import { EDUCATION_DATA, SKILLS_DATA } from '../constants';

export function SkillsEducation() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            className="mb-12 glass p-10 rounded-[2.5rem]"
          >
            <h2 className="text-3xl font-display font-black mb-10">Technical Mastery</h2>
            <div className="space-y-6">
              {SKILLS_DATA.map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-300 tracking-wide">{skill.name}</span>
                    <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: false }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full bg-linear-to-r from-blue-500 to-purple-400 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            className="mb-12 glass p-10 rounded-[2.5rem]"
          >
            <h2 className="text-3xl font-display font-black mb-10">Background</h2>
            <div className="space-y-8 relative">
              <div className="absolute top-0 left-0 w-px h-full bg-white/10" />
              
              {EDUCATION_DATA.map((edu, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30, x: 20 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.2 }}
                  className="pl-8 relative"
                >
                  <div className="absolute top-1.5 left-[-4px] w-2 h-2 rounded-full bg-blue-500 ring-4 ring-slate-900" />
                  <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-widest">{edu.period}</span>
                  <h3 className="text-lg font-bold mt-1 text-white">{edu.degree}</h3>
                  <p className="text-white/50 text-sm">{edu.institution}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
