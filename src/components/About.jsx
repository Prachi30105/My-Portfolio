import React from "react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">

      <div className="max-w-4xl mx-auto text-center px-6">

        <h2 className="text-4xl font-bold dark:text-white">
          About Me
        </h2>

        <div className="w-20 h-1 bg-indigo-500 mx-auto mt-4 mb-8 rounded"></div>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          I'm a passionate MERN Stack Developer focused on building
          scalable web applications and solving real-world problems.
          I enjoy creating modern user interfaces and robust APIs.
        </p>

      </div>
    </section>
  );
};

export default About;