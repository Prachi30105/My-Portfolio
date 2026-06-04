import React from "react";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGit } from "react-icons/fa";
import { SiJavascript, SiMongodb, SiExpress } from "react-icons/si";

const Skills = () => {

  const skills = [
    { name: "HTML", icon: <FaHtml5 size={40} className="text-orange-500"/> },
    { name: "CSS", icon: <FaCss3Alt size={40} className="text-blue-500"/> },
    { name: "JavaScript", icon: <SiJavascript size={40} className="text-yellow-400"/> },
    { name: "React", icon: <FaReact size={40} className="text-cyan-400"/> },
    { name: "Node.js", icon: <FaNodeJs size={40} className="text-green-500"/> },
    { name: "Express", icon: <SiExpress size={40}/> },
    { name: "MongoDB", icon: <SiMongodb size={40} className="text-green-600"/> },
    { name: "Git", icon: <FaGit size={40} className="text-red-500"/> },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-100 dark:bg-gray-800">

      <div className="max-w-5xl mx-auto text-center px-6">

        <h2 className="text-4xl font-bold mb-10 dark:text-white">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow hover:scale-110 transition"
            >

              <div className="flex justify-center mb-3">
                {skill.icon}
              </div>

              <p className="font-semibold dark:text-white">
                {skill.name}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;