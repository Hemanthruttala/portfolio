
export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  featured: boolean;
}

export interface Certification {
  id: string;
  name: string;
  provider: string;
  date?: string;
  credentialUrl?: string;
  image?: string;
  description?: string;
}

export interface Skill {
  name: string;
  description: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  gradient: string;
  skills: Skill[];
}

export interface Hobby {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: string;
}

export interface SiteConfig {
  name: string;
  headline: string;
  university: string;
  campus: string;
  degree: string;
  specialization: string;
  expectedGraduation: string;
  currentLocation: string;
  personalEmail: string;
  universityEmail: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  resumePath: string;
  profileImagePath: string;
  logoPath: string;
  roles: string[];
  heroIntroduction: string;
}
