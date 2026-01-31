
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  location: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  keywords: string;
  metaDescription: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
}

export interface SiteSettings {
  companyName: string;
  phone: string;
  email: string;
  address: string;
  instagram: string;
  heroTitle: string;
  heroSubTitle: string;
}

export type ViewType = 'HOME' | 'ABOUT' | 'SERVICES' | 'PROJECTS' | 'CONTACT' | 'ADMIN' | 'DASHBOARD' | 'BLOG';
