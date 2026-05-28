import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { projects } from '../data';

export default function ProjectDetail({ projectId, onBack }: { projectId: string, onBack: () => void }) {
  const project = projects.find(p => p.id === projectId);

  if (!project) return null;

  return (
    <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        
        <div className="flex items-center gap-3 mb-6">
           <span className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700 ring-1 ring-violet-500/20">
             {project.category}
           </span>
        </div>

        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-8">
          {project.title}
        </h1>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl overflow-hidden mb-12 shadow-2xl shadow-slate-200/50"
        >
          <img src={project.imageUrl} alt={project.title} className="w-full h-auto object-cover max-h-[70vh]" />
        </motion.div>

        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-4">Tentang Proyek</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            {project.description}
            <br/><br/>
            Proyek ini dikembangkan dengan fokus pada pengalaman pengguna yang intuitif dan antarmuka visual yang menarik. Berfokus pada pendekatan desain yang berpusat pada manusia (human-centered design), setiap interaksi dibuat sealami mungkin, memastikan solusi yang ditawarkan tidak hanya terlihat indah namun juga memecahkan masalah dengan elegan.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-y border-slate-200/50 mb-12">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Peran</h3>
              <p className="text-slate-600">Desainer Produk</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Tahun</h3>
              <p className="text-slate-600">2026</p>
            </div>
          </div>
        </div>

        {project.galleryImages && project.galleryImages.length > 0 && (
          <div className="mt-8">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-8">Gambar Referensi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.galleryImages.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`rounded-3xl overflow-hidden shadow-lg shadow-violet-500/5 ${idx === 2 ? 'md:col-span-2 aspect-[21/9]' : 'aspect-video'}`}
                >
                  <img src={img} alt={`Referensi ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
