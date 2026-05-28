export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  galleryImages?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}
