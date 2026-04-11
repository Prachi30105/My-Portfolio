import React from 'react';
import { ThemeToggle } from './ThemeContext';
const Navbar = () => {
  return (
    <>
      <nav className="bg-white text-black dark:bg-gray-900 dark:text-white px-4 md:px-16 lg:px-24 fixed top-0 w-full z-20 ">
        <div className="container py-2 flex justify-center md:justify-between items-center">
          <div className="text-1xl font-bold hidden md:inline">Prachi Patel</div>
          <div className="space-x-6 flex items-center">
            <a href="#home" className="hover:text-blue-600 dark:hover:text-green-400">Home</a>
            <a href="#about" className="hover:text-blue-600 dark:hover:text-green-400">About Me</a>
            <a href="#skills" className="hover:text-blue-600 dark:hover:text-green-400">Skills</a>
            <a href="#projects" className="hover:text-blue-600 dark:hover:text-green-400">Projects</a>
            <a href="#contact" className="hover:text-blue-600 dark:hover:text-green-400">Contact</a>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
