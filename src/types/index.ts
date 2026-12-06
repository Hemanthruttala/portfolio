
import type { Project } from '../types';

const projects: Project[] = [
  {
    id: 'skillchain',
    title: 'SkillChain',
    description:
      'A blockchain-based certificate verification platform that helps students securely store achievements and enables verifiers and employers to authenticate certificates using cryptographic hashes and smart contracts.',
    technologies: [
      'React',
      'TypeScript',
      'Solidity',
      'Blockchain',
      'Supabase',
      'Polygon',
      'IPFS',
    ],
    githubUrl: 'https://github.com/Hemanthruttala/SkillChain',
    liveUrl: 'https://skill-chain-cyan.vercel.app/',
    status: 'completed',
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    description:
      'A responsive personal portfolio showcasing my skills, projects, certifications, and professional profile, built with modern frontend technologies and deployed on Vercel.',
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
      'An AI-powered ingredient scanner that analyzes food and cosmetic product labels to identify potentially harmful ingredients, allergens, and safer alternatives.',
    technologies: [
      'React',
      'JavaScript',
      'Tesseract.js',
      'OCR',
      'Chart.js',
    ],
    liveUrl: 'https://dapper-sunshine-d8e26e.netlify.app/',
    status: 'completed',
    featured: true,
  },
];

export default projects;
