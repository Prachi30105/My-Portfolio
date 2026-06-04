import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">

      <div className="max-w-4xl mx-auto text-center px-6">

        <h2 className="text-4xl font-bold mb-10 dark:text-white">
          Contact Me
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-10">
          Feel free to reach out for opportunities, collaborations, or questions.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Email */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
            <FaEnvelope className="text-indigo-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold dark:text-white">Email</h3>
            <p className="text-gray-600 dark:text-gray-300">
              youremail@gmail.com
            </p>
          </div>

          {/* GitHub */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
            <FaGithub className="text-indigo-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold dark:text-white">GitHub</h3>
            <a
              href="https://github.com/YOUR_GITHUB"
              target="_blank"
              className="text-indigo-500"
            >
              github.com/YOUR_GITHUB
            </a>
          </div>

          {/* LinkedIn */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
            <FaLinkedin className="text-indigo-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold dark:text-white">LinkedIn</h3>
            <a
              href="https://linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              className="text-indigo-500"
            >
              linkedin.com/in/YOUR_LINKEDIN
            </a>
          </div>

          {/* Location */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
            <FaMapMarkerAlt className="text-indigo-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold dark:text-white">Location</h3>
            <p className="text-gray-600 dark:text-gray-300">
              India
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;