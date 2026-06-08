import React, { useState } from "react";

const Github = () => {
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (key) => {
    setImageErrors((prev) => ({ ...prev, [key]: true }));
  };

  const statsUrl = "https://streak-stats.demolab.io/?user=Prachi30105&theme=tokyonight";
  const languagesUrl =
    "https://github-readme-stats.vercel.app/api/top-langs/?username=Prachi30105&layout=compact&theme=tokyonight";

  return (
    <section id="github" className="py-20 bg-gray-100 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 dark:text-white">
          GitHub Activity
        </h2>

        <div className="flex flex-col items-center gap-8">
          {/* GitHub Stats */}
          {!imageErrors.stats ? (
            <img
              src={statsUrl}
              alt="GitHub Stats"
              className="w-full max-w-3xl rounded-lg shadow-lg"
              loading="lazy"
              onError={() => handleImageError("stats")}
            />
          ) : (
            <div className="w-full max-w-3xl bg-white dark:bg-gray-700 rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                Unable to load GitHub stats. Visit{" "}
                <a
                  href="https://github.com/Prachi30105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  my GitHub profile
                </a>{" "}
                to see stats directly.
              </p>
            </div>
          )}

          {/* Top Languages */}
          {!imageErrors.languages ? (
            <img
              src={languagesUrl}
              alt="Top Languages"
              className="w-full max-w-2xl rounded-lg shadow-lg"
              loading="lazy"
              onError={() => handleImageError("languages")}
            />
          ) : (
            <div className="w-full max-w-2xl bg-white dark:bg-gray-700 rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                Unable to load language stats. Visit{" "}
                <a
                  href="https://github.com/Prachi30105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  my GitHub profile
                </a>{" "}
                to see details.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Github;