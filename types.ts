export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  content: string;
  excerpt: string;
  category: string;
  imageUrl?: string;
  comments: Comment[];
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  description?: string;
}

export interface DocumentFile {
  id: string;
  name: string;
  url: string;
  size: string;
  uploadDate: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}