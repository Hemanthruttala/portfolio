import type { Project } from '../types';

const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Upcoming Project',
    description:
      'An exciting project is in development. Details will be shared once the project reaches a presentable stage.',
    technologies: ['React', 'TypeScript', 'Blockchain'],
    status: 'upcoming',
    featured: true,
  },
  {
    id: 'project-2',
    title: 'Upcoming Project',
    description:
      'A new idea is being explored and built. Stay tuned for updates as the project takes shape.',
    technologies: ['Solidity', 'Web3.js', 'Node.js'],
    status: 'upcoming',
    featured: true,
  },
  {
    id: 'project-3',
    title: 'Upcoming Project',
    description:
      'Currently learning and experimenting with new technologies. This project will be added when ready.',
    technologies: ['Python', 'DApp', 'Smart Contracts'],
    status: 'upcoming',
    featured: true,
  },
];

export default projects;
