import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data';

export default function Gallery({ onProjectClick }: { onProjectClick: (id: string) => void }) {
  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">Galeri Karya</h2>
        <p className="text-lg text-slate-600 max-w-2xl">Pilihan proyek desain terbaru saya, mulai dari identitas merek hingga antarmuka digital yang kompleks dan sistem desain web.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            onClick={() => onProjectClick(project.id)}
            className="group cursor-pointer bg-white/60 backdrop-blur-sm p-4 rounded-3xl border border-white/80 shadow-sm hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300"
          >
            <div className="relative overflow-hidden rounded-2xl mb-5 aspect-[4/3] bg-slate-100 ring-1 ring-slate-900/5">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <span className="text-white font-medium flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Lihat Detail <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
            <div className="px-2 pb-2">
              <h3 className="font-display font-semibold text-xl text-slate-900 mb-2 group-hover:text-violet-600 transition-colors">{project.title}</h3>
              <p className="text-sm text-slate-500 mb-4 line-clamp-2">{project.description}</p>
              <div className="flex items-center">
                <span className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 ring-1 ring-violet-500/20">
                  {project.category}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
