import React, { useState } from "react";
import task from "../assets/projects/task-manager.png";
import expense from "../assets/projects/expense-tracker.png";
import job from "../assets/projects/job-tracker.png";
import DemoModal from "./DemoModal";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Task Manager",
      image: task,
      description:
        "A full-stack MERN application to manage daily tasks with CRUD operations, priority levels, and status tracking.",
      tech: "React • Node.js • Express • MongoDB",
      github: "https://github.com/Prachi30105",
      demoUrl: "/My-Portfolio/task-manager-demo.html",
    },
    {
      title: "Expense Tracker",
      image: expense,
      description:
        "Track income and expenses with real-time balance calculation and category-based filtering.",
      tech: "React • Node.js • MongoDB",
      github: "https://github.com/Prachi30105",
      demoUrl: "/My-Portfolio/expense-tracker-demo.html",
    },
    {
      title: "Job Tracker",
      image: job,
      description:
        "Organize job applications with status updates like Applied, Interview, and Offer.",
      tech: "React • Express • MongoDB",
      github: "https://github.com/Prachi30105",
      demoUrl: "/My-Portfolio/job-tracker-demo.html",
    },
  ];

  return (
    <>
      <section
        id="projects"
        className="py-20 bg-white dark:bg-gray-900"
      >
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Section Title */}
          <h2 className="text-4xl font-bold text-center mb-12 dark:text-white">
            My Projects
          </h2>

          {/* Project Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-3 hover:shadow-2xl transition duration-300"
              >
                
                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-48 w-full object-cover"
                />

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                    {project.description}
                  </p>

                  <p className="text-indigo-500 text-sm mb-4 font-medium">
                    {project.tech}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-black transition"
                    >
                      GitHub
                    </a>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                      Live Demo
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      {selectedProject && (
        <DemoModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};

export default Projects;