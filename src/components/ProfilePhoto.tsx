import { useState } from 'react';
import siteConfig from '../config/site';
import TiltCard from './TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProfilePhotoProps {
  className?: string;
}

export default function ProfilePhoto({ className = '' }: ProfilePhotoProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  const showPlaceholder = imageError || !imageLoaded;

  return (
    <TiltCard maxTilt={9} className={!reducedMotion ? 'animate-float' : ''}>
      <div
        className={`relative rounded-full overflow-hidden ${className}`}
        style={{ aspectRatio: '1/1' }}
      >
        {/* Animated gradient border ring */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-electric-cyan via-electric-blue to-electric-violet animate-spin-slow opacity-75 blur-sm" />
        <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-electric-blue via-electric-violet to-electric-cyan opacity-95" />

        {/* Inner container */}
        <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-blue-200/80 bg-gradient-to-br from-white via-blue-50 to-violet-50 dark:border-navy-700 dark:bg-none dark:bg-navy-900">
          {/* Actual image - hidden until loaded */}
          <img
            src={siteConfig.profileImagePath}
            alt={`Portrait of ${siteConfig.name}`}
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              showPlaceholder ? 'absolute opacity-0' : 'opacity-100'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="eager"
          />

          {/* Placeholder */}
          {showPlaceholder && (
            <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
              <div className="relative mb-3">
                <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br from-electric-blue/20 via-electric-violet/20 to-electric-cyan/20 shadow-inner">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-electric-blue/70 dark:text-blue-400/60 sm:h-14 sm:w-14"
                  >
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-medium leading-tight text-navy-700/80 dark:text-blue-300/70">
                Your professional photo
                <br />
                will appear here
              </p>
            </div>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
