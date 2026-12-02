import type { Hobby } from '../types';

const hobbies: Hobby[] = [
  {
    id: 'tech-innovation',
    title: 'Technology & Innovation',
    description:
      'Exploring emerging technologies and understanding how they shape the future.',
    icon: 'Cpu',
    accent: 'from-electric-blue to-electric-cyan',
  },
  {
    id: 'blockchain-web3',
    title: 'Blockchain & Web3 Exploration',
    description:
      'Learning about decentralized systems, blockchain networks and Web3 technologies.',
    icon: 'Blocks',
    accent: 'from-electric-violet to-electric-blue',
  },
  {
    id: 'coding-problem-solving',
    title: 'Coding & Problem Solving',
    description:
      'Improving programming skills through coding challenges and logical thinking.',
    icon: 'Code2',
    accent: 'from-electric-cyan to-blue-600',
  },
  {
    id: 'learning-new-tech',
    title: 'Learning New Technologies',
    description:
      'Exploring new programming languages, frameworks and development tools.',
    icon: 'Sparkles',
    accent: 'from-blue-600 to-electric-violet',
  },
  {
    id: 'cricket',
    title: 'Cricket',
    description:
      'Following cricket, enjoying competitive matches and supporting my favourite teams.',
    icon: 'Trophy',
    accent: 'from-electric-violet to-electric-cyan',
  },
  {
    id: 'travelling',
    title: 'Travelling',
    description:
      'Exploring new places, experiencing different environments and discovering new perspectives.',
    icon: 'Compass',
    accent: 'from-electric-cyan to-electric-violet',
  },
];

export default hobbies;
