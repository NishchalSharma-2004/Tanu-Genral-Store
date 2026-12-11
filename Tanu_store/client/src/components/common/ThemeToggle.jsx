import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
      className={`relative flex items-center gap-2 px-3 py-2 rounded-xl glass-panel cursor-pointer text-sm font-medium ${className}`}
    >
      {isDark ? (
        <>
          <Sun className="w-4 h-4 text-[#5B8CFF]" />
          <span className="hidden sm:inline text-xs">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-[#173FAD]" />
          <span className="hidden sm:inline text-xs">Dark</span>
        </>
      )}
    </motion.button>
  );
}
