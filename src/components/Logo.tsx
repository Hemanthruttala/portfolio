import { useState } from 'react';
import { motion } from 'framer-motion';
import { Hexagon } from 'lucide-react';
import siteConfig from '../config/site';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  animateHover?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-16 w-16 rounded-2xl',
};

const ICON_SIZES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-8 w-8',
};

export default function Logo({
  size = 'md',
  animateHover = true,
  className = '',
}: LogoProps) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const showPlaceholder = imgError || !imgLoaded;

  return (
    <motion.span
      whileHover={animateHover ? { scale: 1.06, rotate: 2 } : undefined}
      whileTap={animateHover ? { scale: 0.95 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`relative inline-flex shrink-0 items-center justify-center p-[2px] bg-gradient-to-br from-electric-cyan via-electric-blue to-electric-violet shadow-md shadow-blue-500/20 ${SIZE_CLASSES[size]} ${className}`}
    >
      <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit] bg-white dark:bg-navy-950">
        <img
          src={siteConfig.logoPath}
          alt={`${siteConfig.name} logo`}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            showPlaceholder ? 'opacity-0 absolute' : 'opacity-100'
          }`}
        />

        {showPlaceholder && (
          <span className="relative flex items-center justify-center" aria-hidden="true">
            <Hexagon
              className={`${ICON_SIZES[size]} text-electric-blue dark:text-electric-cyan stroke-[2.2]`}
            />
            <span className="absolute h-2 w-2 rounded-full bg-gradient-to-tr from-electric-cyan to-electric-violet" />
          </span>
        )}
      </span>
    </motion.span>
  );
}
