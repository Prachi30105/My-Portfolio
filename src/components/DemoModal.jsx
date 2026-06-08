import React from "react";

const DemoModal = ({ project, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
          <h2 className="text-2xl font-bold dark:text-white">
            {project.title} - Live Demo
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {project.demoUrl ? (
            <iframe
              src={project.demoUrl}
              title={project.title}
              className="w-full rounded-lg"
              style={{ minHeight: "500px" }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-96 text-center">
              <h3 className="text-2xl font-bold mb-4 dark:text-white">
                Live demo for {project.title} coming soon!
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Check back later or visit the GitHub repository for source code.
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                View on GitHub
              </a>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t dark:border-gray-700 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-800 text-white rounded-lg hover:bg-black"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoModal;