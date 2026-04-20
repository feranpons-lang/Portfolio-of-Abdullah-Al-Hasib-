import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, Sun, Moon } from 'lucide-react';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Work', href: '#work' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isLight, setIsLight] = React.useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light') {
        document.documentElement.classList.add('light');
        return true;
      }
    }
    return false;
  });

  const toggleTheme = () => {
    const newTheme = !isLight;
    setIsLight(newTheme);
    if (newTheme) {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      // Calculate more precise position using getBoundingClientRect
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tighter transition-colors"
        >
          <span className={isLight ? "text-slate-900" : "text-white"}>HASIB</span><span className="text-blue-400">.</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
            aria-label="Toggle theme"
          >
            {isLight ? <Moon className="w-5 h-5 text-slate-900" /> : <Sun className="w-5 h-5 text-white" />}
          </button>
          <div className="glass px-8 py-2 rounded-full flex gap-10 text-sm font-medium">
            {navItems.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`${isLight ? 'text-slate-900/60 hover:text-slate-900' : 'text-white/60 hover:text-white'} transition-colors`}
              >
                {item.name}
              </motion.a>
            ))}
          </div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => handleNavClick(e, '#contact')}
            className={`px-8 py-2.5 rounded-full ${isLight ? 'bg-slate-900 text-white' : 'bg-white text-black'} text-[10px] font-black uppercase tracking-[0.2em] hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-lg`}
          >
            Hire Me
          </motion.a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full glass"
            aria-label="Toggle theme"
          >
            {isLight ? <Moon className="w-5 h-5 text-slate-900" /> : <Sun className="w-5 h-5 text-white" />}
          </button>
          <button 
            className="text-neutral-400 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass overflow-hidden mx-6 mt-4 rounded-3xl"
          >
            <div className="px-8 py-10 flex flex-col gap-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-xl font-bold uppercase tracking-tight transition-colors ${isLight ? 'text-slate-900/60 hover:text-slate-900' : 'text-white/60 hover:text-white'}`}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className={`mt-4 w-full py-4 rounded-full font-black text-center uppercase tracking-widest text-sm transition-all ${isLight ? 'bg-slate-900 text-white' : 'bg-white text-black'}`}
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
