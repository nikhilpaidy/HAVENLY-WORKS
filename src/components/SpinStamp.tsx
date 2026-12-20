import React from 'react';
import { Globe } from 'lucide-react';

interface SpinStampProps {
  text?: string;
  className?: string;
  size?: number;
}

export const SpinStamp: React.FC<SpinStampProps> = ({
  text = 'HAVENLYWORK • TOGETHERNESS • ',
  className = '',
  size = 112
}) => {
  const repeated = text.repeat(2);
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow text-white"
        aria-hidden="true"
      >
        <defs>
          <path
            id="hwStampCircle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.6"
          fontWeight="600"
          letterSpacing="2.4"
        >
          <textPath href="#hwStampCircle">{repeated}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/35 flex items-center justify-center text-white">
          <Globe className="w-5 h-5 stroke-[1.6]" />
        </div>
      </div>
    </div>
  );
};
