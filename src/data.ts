import { Project, BlogPost } from './types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Rebranding E-commerce Maju Jaya',
    category: 'Brand Identity',
    imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2988&auto=format&fit=crop',
    description: 'Desain ulang identitas visual untuk platform e-commerce terkemuka.',
    galleryImages: [
      'https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=3270&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3270&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=3270&auto=format&fit=crop'
    ]
  },
  {
    id: '2',
    title: 'Aplikasi Keuangan "FinSmart"',
    category: 'UI/UX Design',
    imageUrl: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=3270&auto=format&fit=crop',
    description: 'Antarmuka aplikasi manajemen keuangan pribadi yang intuitif.',
    galleryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3270&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=3270&auto=format&fit=crop'
    ]
  },
  {
    id: '3',
    title: 'Kampanye Sosial "Bumi Hijau"',
    category: 'Illustration',
    imageUrl: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=3270&auto=format&fit=crop',
    description: 'Seri ilustrasi untuk kampanye kesadaran lingkungan.',
    galleryImages: [
      'https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=3270&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2988&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=3270&auto=format&fit=crop'
    ]
  },
  {
    id: '4',
    title: 'Website Studio Arsitektur',
    category: 'Web Design',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=3270&auto=format&fit=crop',
    description: 'Website portofolio minimalis untuk firma arsitektur.',
    galleryImages: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=3269&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=3270&auto=format&fit=crop'
    ]
  },
  {
    id: '5',
    title: 'Desain Kemasan Kopi Lokal',
    category: 'Packaging Design',
    imageUrl: 'https://images.unsplash.com/photo-1587049352847-8d4e8941552a?q=80&w=3270&auto=format&fit=crop',
    description: 'Desain kemasan premium untuk varian kopi nusantara.',
    galleryImages: [
      'https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=3270&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610889556528-9a370e440ceb?q=80&w=3284&auto=format&fit=crop'
    ]
  },
  {
    id: '6',
    title: 'Sistem Desain "Metro"',
    category: 'Design System',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=3200&auto=format&fit=crop',
    description: 'Pustaka komponen UI yang komprehensif untuk pengembang web.',
    galleryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3270&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=3270&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=3270&auto=format&fit=crop'
    ]
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Mengapa Desain Minimalis Bukan Berarti Membosankan',
    excerpt: 'Menjelajahi konsep ruang putih dan tipografi untuk menciptakan antarmuka yang elegan namun berdampak kuat. Kesederhanaan adalah puncak dari fungsionalitas.',
    date: '24 Mei 2026',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Masa Depan Antarmuka Pengguna Berbasis Gestur',
    excerpt: 'Bagaimana gestur spasial dan interaksi mikro akan membentuk cara kita berinteraksi dengan aplikasi perangkat. Mengikuti revolusi realitas campuran.',
    date: '12 April 2026',
    readTime: '8 min read'
  },
  {
    id: '3',
    title: 'Pentingnya Aksesibilitas dalam Desain Produk',
    excerpt: 'Langkah-langkah praktis untuk memastikan produk digital Anda dapat digunakan oleh semua lapisan masyarakat, menciptakan desain inklusif berstandar global.',
    date: '03 Maret 2026',
    readTime: '6 min read'
  }
];
