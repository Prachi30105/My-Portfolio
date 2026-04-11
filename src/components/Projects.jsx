import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projectsData = [
 {
    id: 1,
    title: "Expense Tracker Dashboard",
    description:
      "A full-stack MERN application to track income and expenses, visualize spending using charts, and export financial reports.",
    image: "expense-tracker.png",
    github: "https://github.com/Prachi30105/mern-expense-tracker",
    demo: "https://mern-expense-tracker-red-tau.vercel.app",
  },
  {
    id: 2,
    title: "Task Manager – MERN App",
    description:
      "A task management application that allows users to create, update, complete, and delete tasks with categories and due dates.",
    image: "task-manager.png",
    github: "https://github.com/Prachi30105/task-manager-mern",
    demo: "https://task-manager-mern.vercel.app",
  },
  {
    id: 3,
    title: "Job Tracker Dashboard",
    description:
      "A job tracking dashboard built with the MERN stack that allows users to manage job applications, track application progress, and update status.",
    image: "job-tracking.png",
    github: "https://github.com/Prachi30105/job-tracker",
    demo: "https://job-tracker.vercel.app",
  },
];

const Projects = () => {
  return (
    <div
      className="bg-white text-black dark:bg-gray-900 dark:text-white py-20"
      id="projects"
    >
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105"
            >
              <img
                src={project.image}
                alt={project.title}
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />

              <h3 className="text-2xl font-bold mb-2 text-white">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4">{project.description}</p>

              {/* Buttons */}
              <div className="flex gap-4">

                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-gray-700 text-white px-4 py-2 rounded-full hover:bg-gray-600 transition"
                >
                  <FaGithub className="mr-2" />
                  GitHub
                </a>

                {/* Live Demo */}
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full hover:from-blue-500 hover:to-green-400 transition"
                >
                  <FaExternalLinkAlt className="mr-2" />
                  Live Demo
                </a>

              </div>
            </div>
          ))}
        </div>

        {/* Check My Github Button */}
        <div className="flex justify-center mt-16">
          <a
            href="https://github.com/Prachi30105"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white text-lg font-semibold rounded-full shadow-lg hover:from-blue-500 hover:to-green-400 transition-all duration-300 border-2 border-transparent hover:border-blue-600"
          >
            Check My Github
            <span className="ml-3 transform group-hover:translate-x-1 transition-transform duration-300 text-2xl">
              →
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;