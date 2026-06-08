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
          
          <Link to="github" smooth={true} className="cursor-pointer">
            GitHub
          </Link>

          <Link to="contact" smooth={true} className="cursor-pointer">
            Contact
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;