import { useState, useEffect, useRef } from "react";



// Animated progress bar component
function AnimatedBar({ level, delay = 0 }) {
  const [width, setWidth] = useState("0%");
  useEffect(() => {
    const timeout = setTimeout(() => setWidth(level + "%"), 200 + delay);
    return () => clearTimeout(timeout);
  }, [level, delay]);
  return (
    <div
      className="h-2 rounded-full transition-all duration-1000 bg-gradient-to-r from-green-400 to-blue-500"
      style={{ width }}
    />
  );
}


const skills = [
  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  // { name: "TypeScript", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  // { name: "Next.js", level: 80, category: "frontend" },

  // Backend
  { name: "Node.js", level: 80, category: "backend" },
  // { name: "Express", level: 75, category: "backend" },
  { name: "Python", level: 65, category: "backend" },

  // Tools
  { name: "Git/GitHub", level: 90, category: "tools" },
  // { name: "Web Strom", level: 70, category: "tools" },
  // { name: "Figma", level: 85, category: "tools" },
  { name: "VS COde", level: 95, category: "tools" },

  // Database
  // { name: "MongoDB", level: 70, category: "database" },
  { name: "MySql", level: 90, category: "database" },
];

const categories = ["all", "frontend", "backend", "tools", "database"];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter((skill)=> activeCategory === "all" || skill.category === activeCategory )

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30 ">
      <div className="container mx-auto max-w-5xl ">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center animate__animated animate__bounceInDown">
          My  Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12 ">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full transition-colors duration-300 capitalize ` +
                (activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bd-secondary")
              }
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {filteredSkills.map((skill, key) => (
            <div
              key={activeCategory + '-' + skill.name}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden mb-2">
                <AnimatedBar level={skill.level} delay={key * 180} />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-gray-500 dark:text-gray-300">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;