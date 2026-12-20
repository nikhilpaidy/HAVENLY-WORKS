import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="w-9 h-9 rounded-full flex items-center justify-center border border-[#DCEAE3] dark:border-[#1B4030] bg-white dark:bg-[#0E2A1E] text-[#0A3826] dark:text-[#6EE7B7] hover:bg-[#ECFDF5] dark:hover:bg-[#133827] transition-all duration-300"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};
