import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '../data';

export default function Blog() {
  return (
    <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">Jurnal & Pemikiran</h2>
        <p className="text-lg text-slate-600">Eksplorasi literatur tentang desain antarmuka, masa depan teknologi, dan proses kreatif di balik layar pembuatan produk.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogPosts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group flex flex-col justify-between cursor-pointer bg-white/70 backdrop-blur-md border border-white/80 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-fuchsia-500/10 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-200/50 to-fuchsia-200/50 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-700 ease-out" />
            
            <div>
              <div className="flex items-center gap-3 text-sm text-violet-600 mb-6 font-semibold bg-violet-50 w-max px-3 py-1 rounded-full shadow-inner border border-violet-100">
                <time>{post.date}</time>
                <span className="w-1 h-1 rounded-full bg-violet-300"></span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4 group-hover:text-violet-700 transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-600 mb-8 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>
            
            <div className="flex items-center pt-4 border-t border-slate-100/50">
              <span className="inline-flex items-center text-sm font-semibold text-violet-600 group-hover:text-fuchsia-600 transition-colors">
                Baca selengkapnya 
                <motion.span
                  className="ml-2"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
