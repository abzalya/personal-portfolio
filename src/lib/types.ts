export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  heroImage: string;
  images: ProjectImage[];
  placeholder: boolean;
  order: number;
}

export interface ProjectWithContent extends Project {
  content: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage?: string;
}

export interface BlogPostWithContent extends BlogPost {
  content: string;
}
