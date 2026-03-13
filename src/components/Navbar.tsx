import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { BsMoonStarsFill, BsSunFill, BsList, BsX } from 'react-icons/bs';
import Link from 'next/link';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
              Portfolio.
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="#about" className="text-slate-600 hover:text-blue-500 dark:text-slate-300 dark:hover:text-purple-400 transition-colors">About</Link>
            <Link href="#projects" className="text-slate-600 hover:text-blue-500 dark:text-slate-300 dark:hover:text-purple-400 transition-colors">Projects</Link>
            <Link href="#skills" className="text-slate-600 hover:text-blue-500 dark:text-slate-300 dark:hover:text-purple-400 transition-colors">Skills</Link>
            <Link href="#blog" className="text-slate-600 hover:text-blue-500 dark:text-slate-300 dark:hover:text-purple-400 transition-colors">Blog</Link>
            
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              aria-label="Toggle Dark Mode"
            >
              {mounted && (theme === 'dark' ? <BsSunFill size={18} /> : <BsMoonStarsFill size={18} />)}
            </button>
          </div>
          
          <div className="md:hidden flex items-center space-x-4">
             <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 transition"
            >
              {mounted && (theme === 'dark' ? <BsSunFill size={18} /> : <BsMoonStarsFill size={18} />)}
            </button>
            <button onClick={toggleMenu} className="text-slate-500 dark:text-slate-400">
              {mobileMenuOpen ? <BsX size={28} /> : <BsList size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-col px-4 pt-2 pb-6 shadow-xl">
          <Link href="#about" onClick={toggleMenu} className="py-3 items-center border-b border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">About</Link>
          <Link href="#projects" onClick={toggleMenu} className="py-3 items-center border-b border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">Projects</Link>
          <Link href="#skills" onClick={toggleMenu} className="py-3 items-center border-b border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">Skills</Link>
          <Link href="#blog" onClick={toggleMenu} className="py-3 items-center text-slate-700 dark:text-slate-300">Blog</Link>
        </div>
      )}
    </nav>
  );
}
