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

export interface CvExperience {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface CvEducation {
  institution: string;
  degree: string;
  period: string;
}

export interface CvProject {
  name: string;
  description: string;
  url: string;
  technologies: string[];
}

export interface CvData {
  experience: CvExperience[];
  education: CvEducation[];
  skills: string[];
  projects: CvProject[];
}
