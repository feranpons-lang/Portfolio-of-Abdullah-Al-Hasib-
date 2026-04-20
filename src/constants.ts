import { Expertise, Project, BlogPost, Education, Skill, Testimonial } from './types';

export const EXPERTISE_DATA: Expertise[] = [
  {
    title: "Innovative Ideas",
    icon: "Lightbulb",
    description: "Transforming complex problems into elegant, user-centric digital solutions."
  },
  {
    title: "Web Development",
    icon: "Code",
    description: "Building responsive, high-performance web applications using modern stacks."
  },
  {
    title: "SEO Optimization",
    icon: "Search",
    description: "Improving search visibility and organic traffic through data-driven strategies."
  },
  {
    title: "Wordpress",
    icon: "Layout",
    description: "Creating custom, easy-to-manage sites with powerful CMS capabilities."
  },
  {
    title: "Software Solutions",
    icon: "Cpu",
    description: "Developing robust software architectures tailored to specific business needs."
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "0",
    title: "Humble Skill",
    description: "High-performance microjob marketplace connecting skilled professionals with targeted digital tasks through real-time matching.",
    category: "Microjob Platform",
    image: "https://picsum.photos/seed/freelance-marketplace-app/800/600",
    link: "https://humbleskill.work"
  },
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Scalable shopping experience featuring real-time inventory synchronization and seamless Stripe payment integration.",
    category: "Full Stack",
    image: "https://picsum.photos/seed/shop/800/600",
    link: "#"
  },
  {
    id: "2",
    title: "Portfolio Architect",
    description: "Next-gen React-based portfolio builder with dynamic theme customization and SEO-optimized architecture.",
    category: "Web App",
    image: "https://picsum.photos/seed/arch/800/600",
    link: "#"
  },
  {
    id: "3",
    title: "Health Metrics Dashboard",
    description: "Advanced data visualization suite transforming complex patient metrics into actionable healthcare insights.",
    category: "Data Viz",
    image: "https://picsum.photos/seed/health/800/600",
    link: "#"
  },
  {
    id: "4",
    title: "Eco-Tracker",
    description: "Mobile-first carbon footprint tracker featuring real-time analytics and interactive community progress tracking.",
    category: "Mobile",
    image: "https://picsum.photos/seed/eco/800/600",
    link: "#"
  },
  {
    id: "5",
    title: "AI Image Generator",
    description: "AI-powered creative engine leveraging neural networks to generate unique high-fidelity digital artwork.",
    category: "AI/ML",
    image: "https://picsum.photos/seed/ai/800/600",
    link: "#"
  },
  {
    id: "6",
    title: "Crypto Wallet",
    description: "Secure Web3 interface for intuitive digital asset management with integrated real-time market telemetry.",
    category: "Web3",
    image: "https://picsum.photos/seed/crypto/800/600",
    link: "#"
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    degree: "Full Stack Development",
    institution: "Elite Tech Academy",
    period: "2024 - 2026"
  },
  {
    degree: "Wordpress Mastery",
    institution: "Digital Design Inst",
    period: "2024 - 2026"
  },
  {
    degree: "SEO Optimization",
    institution: "Web Growth Pro",
    period: "2024 - 2026"
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "Tailwind CSS", level: 100 },
  { name: "WordPress", level: 95 },
  { name: "SEO Optimization", level: 88 }
];

export const BLOG_DATA: BlogPost[] = [
  {
    title: "Renovating National Gallery",
    date: "March 15, 2024",
    excerpt: "Exploring the intersection of classical art and modern web accessibility.",
    category: "Case Study"
  },
  {
    title: "Wordpress for a Beginner",
    date: "February 28, 2024",
    excerpt: "Everything you need to know to start your journey with the world's most popular CMS.",
    category: "Tutorial"
  },
  {
    title: "Make website from scratch",
    date: "January 14, 2024",
    excerpt: "A deep dive into the fundamentals of HTML, CSS, and modern JavaScript.",
    category: "Guide"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    name: "Alex Rivera",
    quote: "Hasib transformed our digital presence with a stunning, high-performance website that exceeded all our expectations.",
    company: "TechFlow Systems"
  },
  {
    name: "Sarah Chen",
    quote: "Professional, creative, and highly skilled. The frosted glass design implemented for our dashboard is simply beautiful.",
    company: "Creative Pulse"
  },
  {
    name: "Michael Brown",
    quote: "Exceptional attention to detail. Our organic traffic doubled within three months of the SEO audit and implementation.",
    company: "Growth Labs"
  }
];
