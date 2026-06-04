import React from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-white dark:bg-gray-900 shadow z-50">

      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">

        <h1 className="text-xl font-bold dark:text-white">
          Prachi Patel
        </h1>

        <div className="flex gap-6 text-gray-700 dark:text-white">

          <Link to="home" smooth={true} className="cursor-pointer">
            Home
          </Link>

          <Link to="about" smooth={true} className="cursor-pointer">
            About
          </Link>

          <Link to="skills" smooth={true} className="cursor-pointer">
            Skills
          </Link>

          <Link to="projects" smooth={true} className="cursor-pointer">
            Projects
          </Link>

          {/* GitHub link */}
          <a
            href="https://github.com/Prachi30105"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hover:text-indigo-500"
          >
            GitHub
          </a>

          <Link to="contact" smooth={true} className="cursor-pointer">
            Contact
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;