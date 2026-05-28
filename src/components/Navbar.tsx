import { motion } from 'motion/react';
import { Menu, X, Dribbble, Github, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ currentView, setCurrentView }: { currentView: string, setCurrentView: (view: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'gallery', label: 'Galeri Karya' },
    { id: 'blog', label: 'Blog' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <span
          onClick={() => setCurrentView('home')}
          className="font-display font-bold text-2xl cursor-pointer tracking-tight group"
        >
          Bud<span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent group-hover:from-fuchsia-500 group-hover:to-orange-500 transition-all duration-300">.</span>
        </span>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`relative text-sm font-medium transition-all px-4 py-2 rounded-full ${
                currentView === item.id ? 'text-violet-700 bg-violet-100 shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-5 text-slate-400">
          <a href="#" className="hover:text-slate-900 transition-colors"><Twitter className="w-5 h-5" /></a>
          <a href="#" className="hover:text-slate-900 transition-colors"><Dribbble className="w-5 h-5" /></a>
          <a href="#" className="hover:text-slate-900 transition-colors"><Github className="w-5 h-5" /></a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-5 shadow-xl absolute w-full"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsOpen(false);
              }}
              className={`block w-full text-left text-lg font-medium transition-colors ${
                currentView === item.id ? 'text-indigo-600' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="flex items-center space-x-6 pt-4 border-t border-slate-100 text-slate-400">
            <a href="#" className="hover:text-slate-900"><Twitter className="w-6 h-6" /></a>
            <a href="#" className="hover:text-slate-900"><Dribbble className="w-6 h-6" /></a>
            <a href="#" className="hover:text-slate-900"><Github className="w-6 h-6" /></a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
