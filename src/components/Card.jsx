import React from "react";

const Card = ({ icon, title, description }) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:scale-105 transition">

      <div className="text-2xl text-blue-500 mb-3">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-2">
        {title}
      </h3>

      <p className="text-sm text-gray-600 dark:text-gray-300">
        {description}
      </p>

    </div>
  );
};

export default Card;