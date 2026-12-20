import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-28 text-center space-y-5 hw-page-enter">
      <div className="font-display text-7xl sm:text-8xl font-semibold text-[#008C4A] dark:text-[#34D399]">
        404
      </div>
      <h1 className="font-display text-3xl font-semibold text-[#091E15] dark:text-white">
        Page not found
      </h1>
      <p className="text-sm text-[#6B8579] max-w-md mx-auto">
        The workspace page you are looking for moved or does not exist.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0A261B] hover:bg-[#008C4A] text-white text-xs font-semibold transition-colors"
      >
        <span>Return Home</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
};
