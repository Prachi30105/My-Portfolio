import React from "react";

const Main = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-6"
    >
      <div>

        <h1 className="text-5xl font-bold mb-6">
          Hi, I'm Prachi Patel
        </h1>

        <h2 className="text-2xl font-semibold mb-6">
          MERN Stack Developer
        </h2>

        <p className="max-w-2xl mx-auto mb-8">
          I build modern full-stack web applications using
          MongoDB, Express, React and Node.js.
        </p>

        <div className="flex justify-center gap-4">

          <a
            href="#projects"
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            View Projects
          </a>

          <a
            href="https://github.com/Prachi30105"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition"
          >
            GitHub
          </a>
          
          <a
            href="/My-Portfolio/PrachiPatel-Full-Stack-Developer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition"
          >
            Resume
          </a>

        </div>
      </div>
    </section>
  );
};

export default Main;