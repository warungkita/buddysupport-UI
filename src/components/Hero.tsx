import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero({ setCurrentView }: { setCurrentView: (view: string) => void }) {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center max-w-7xl mx-auto">
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 max-w-2xl"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 text-violet-700 font-medium text-sm mb-8 shadow-sm border border-violet-200"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500"></span>
            </span>
            Desainer Produk Digital & Kreator Visual
          </motion.div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-[4.5rem] xl:text-[5rem] font-bold tracking-tight text-slate-900 leading-[1.05] mb-8">
            Menciptakan pengalaman <br className="hidden lg:block"/> 
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 bg-clip-text text-transparent">
              digital yang bermakna.
            </span>
            <motion.span 
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              className="inline-block ml-4 origin-bottom-right"
            >
              👋
            </motion.span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mb-12 leading-relaxed">
            Saya memadukan estetika minimalis dengan fungsionalitas cerdas untuk membantu merek menonjol di dunia digital yang bising. Menyelesaikan masalah melalui desain inovatif.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentView('gallery')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 group shadow-xl shadow-fuchsia-500/20"
            >
              Lihat Karya Saya
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentView('blog')}
              className="w-full sm:w-auto px-8 py-4 bg-white/80 backdrop-blur-md text-slate-900 border border-slate-200/50 rounded-full font-medium hover:bg-white transition-colors flex items-center justify-center shadow-lg shadow-slate-200/20"
            >
              Baca Jurnal Saya
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-[260px] md:max-w-[300px] lg:max-w-[360px] relative shrink-0 mx-auto"
        >
          <div className="relative w-full aspect-[4/5] object-cover rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/80 mt-10 lg:mt-0">
            <img 
              src="https://meteornews.id/storage/ads/bzFEApdLihz3JbtD02y3vmFlrZ7eY866OfzKwUP9.jpg" 
              alt="Foto Profil" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/20 to-transparent mix-blend-overlay"></div>
          </div>
          
          
        </motion.div>
      </div>
    </section>
  );
}
