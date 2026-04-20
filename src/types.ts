export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  link: string;
}

export interface Expertise {
  title: string;
  icon: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface BlogPost {
  title: string;
  date: string;
  excerpt: string;
  category: string;
}

export interface Testimonial {
  name: string;
  quote: string;
  company: string;
  image?: string;
}
