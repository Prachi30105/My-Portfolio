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
            <a
              href="mailto:Prachipatel30105@gmail.com"
              className="text-indigo-500 hover:underline"
            >
              Prachipatel30105@gmail.com
            </a>
          </div>

          {/* GitHub */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
            <FaGithub className="text-indigo-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold dark:text-white">GitHub</h3>
            <a
              href="https://github.com/Prachi30105"
              target="_blank"
              className="text-indigo-500"
            >
              github.com/Prachi30105
            </a>
          </div>

          {/* LinkedIn */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
            <FaLinkedin className="text-indigo-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold dark:text-white">LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/prachi-patel-446b5533a"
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