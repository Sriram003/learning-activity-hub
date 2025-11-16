
import React from 'react';
import { Icon } from './Icon';

interface HeaderProps {
    currentTheme: string;
    toggleTheme: () => void;
}

/**
 * The application header component.
 * Displays the application title and a theme toggle button.
 * It's a "sticky" header, so it stays at the top of the screen on scroll.
 */
const Header: React.FC<HeaderProps> = ({ currentTheme, toggleTheme }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
            <div className="bg-primary-light dark:bg-slate-700 p-2 rounded-lg">
                <Icon name="BookOpen" className="h-6 w-6 text-primary dark:text-sky-400" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
            Learning Activities
            </h1>
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark dark:focus:ring-offset-slate-800"
          aria-label="Toggle dark mode"
        >
          {currentTheme === 'light' ? <Icon name="Moon" /> : <Icon name="Sun" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
