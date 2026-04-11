import React from 'react';

const Card = ({ icon, title, description }) => {
  return (
    <div className="flex items-start gap-4 bg-white dark:bg-gray-800 shadow rounded-lg p-6 border border-gray-100 dark:border-gray-700">
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white text-2xl">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-gray-600 text-base leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default Card;
