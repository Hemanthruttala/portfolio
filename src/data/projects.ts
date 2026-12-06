
import type { Project } from '../types';

const projects: Project[] = [
  {
    id: 'skillchain',
    title: 'SkillChain',
    description:
      'A blockchain-powered certificate verification platform that helps students securely store achievements, detect duplicate certificates, and share verifiable credentials with employers.',
    image: '/images/skillchain-preview.png',
    technologies: [
      'React',
      'TypeScript',
      'Solidity',
      'Hardhat',
      'Polygon',
      'Supabase',
      'IPFS',
    ],
    githubUrl: 'https://github.com/Hemanthruttala/SkillChain',
    liveUrl: 'https://skill-chain-uc51.vercel.app/',
    status: 'completed',
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    description:
      'A responsive professional portfolio showcasing my profile, technical skills, certifications, hobbies, and projects, with interactive animations and a modern user interface.',
    image: '/images/portfolio-preview.png',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Framer Motion',
      'CSS',
      'Git',
      'GitHub',
      'Vercel',
    ],
    githubUrl: 'https://github.com/Hemanthruttala/portfolio',
    liveUrl: 'https://portfolio-pglh-red.vercel.app/',
    status: 'completed',
    featured: true,
  },
  {
    id: 'ingredia',
    title: 'INGREDIA – Ingredient Intelligence',
    description:
      'An AI-powered ingredient scanner that analyzes food and cosmetic product labels to identify potentially harmful ingredients, highlight allergens, provide safety insights, and suggest safer alternatives.',
    image: '/images/ingredia-preview.png',
    technologies: [
      'React',
      'JavaScript',
      'Tesseract.js',
      'OCR',
      'Chart.js',
      'Netlify',
    ],
    liveUrl: 'https://dapper-sunshine-d8e26e.netlify.app/',
    status: 'completed',
    featured: true,
  },
];

export default projects;
