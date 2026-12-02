import type { SkillCategory } from '../types';

const skillCategories: SkillCategory[] = [
  {
    title: 'Web3 & Blockchain',
    icon: 'Blocks',
    gradient: 'from-blue-500 to-violet-600',
    skills: [
      {
        name: 'Blockchain Development',
        description:
          'Understanding blockchain architecture, consensus mechanisms, and distributed ledger technology.',
        icon: 'Link',
      },
      {
        name: 'DApp Development',
        description:
          'Building decentralized applications with smart contracts and Web3 integration.',
        icon: 'Globe',
      },
      {
        name: 'Smart Contract Development',
        description:
          'Writing, testing, and deploying Solidity smart contracts on Ethereum.',
        icon: 'Blocks',
      },
    ],
  },
  {
    title: 'Development',
    icon: 'Code2',
    gradient: 'from-cyan-500 to-blue-600',
    skills: [
      {
        name: 'Frontend Development',
        description:
          'Creating responsive, interactive user interfaces with modern frameworks and clean design.',
        icon: 'Monitor',
      },
      {
        name: 'Python',
        description:
          'Writing scripts, solving algorithmic challenges, and building applications with Python.',
        icon: 'Terminal',
      },
      {
        name: 'Java',
        description:
          'Object-oriented programming, data structures implementation, and application development.',
        icon: 'Coffee',
      },
    ],
  },
  {
    title: 'Foundations',
    icon: 'BookOpen',
    gradient: 'from-violet-500 to-purple-600',
    skills: [
      {
        name: 'Data Structures & Algorithms',
        description:
          'Learning fundamental data structures and algorithms for efficient problem-solving.',
        icon: 'Network',
      },
      {
        name: 'Programming Fundamentals',
        description:
          'Understanding Python, Java, object-oriented programming, and core programming concepts.',
        icon: 'Code2',
      },
      {
        name: 'Computer Science Core Concepts',
        description:
          'Understanding Database Management Systems, Operating Systems, Computer Networks, and core computer science principles.',
        icon: 'Database',
      },
    ],
  },
  {
    title: 'Professional',
    icon: 'Users',
    gradient: 'from-pink-500 to-rose-600',
    skills: [
      {
        name: 'Communication Skills',
        description:
          'Effective verbal and written communication for teamwork, presentations, and professional interactions.',
        icon: 'MessageCircle',
      },
      {
        name: 'Problem Solving & Critical Thinking',
        description:
          'Analytical thinking, logical reasoning, and the ability to identify challenges and develop practical solutions.',
        icon: 'Brain',
      },
      {
        name: 'Adaptability & Time Management',
        description:
          'Learning quickly, managing priorities effectively, adapting to new technologies, and completing tasks efficiently.',
        icon: 'Clock',
      },
    ],
  },
];

export default skillCategories;
