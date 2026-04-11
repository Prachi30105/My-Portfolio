import React from 'react'
import prachi from '../assets/prachi.png'

const Main = () => {
  return (
    <div className='bg-white text-black dark:bg-gray-900 dark:text-white text-center py-24 md:py-40 relative flex flex-col items-center justify-center min-h-[70vh]'>
      
        {/* <img src={prachi} alt="" className='mx-auto mb-4 w-48 h-48 rounded-full object-cover transform transition-transform duration-300 hover:scale-105'/> */}

        <h1 className='text-2xl md:text-4xl font-bold mb-4'>
            I'm {""}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Prachi Patel</span>
             , Backend Developer
        </h1>

        <p className='mt-2 md:mt-4 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto px-4'>
            I am a Backend Developer with a passion for building robust and scalable applications. I have experience in various backend technologies and frameworks, and I love solving complex problems through code. My goal is to create efficient and maintainable systems that enhance user experiences and drive business success.
        </p>
        
        <div className='mt-6 md:mt-8 space-x-0 md:space-x-4 flex flex-col md:flex-row items-center justify-center'></div>

        {/* Scroll Down Indicator */}
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-4 md:bottom-8 flex flex-col items-center animate-fadeIn">
          <span className="text-gray-600 dark:text-gray-300 mb-1 text-sm md:text-base">Scroll</span>
          <svg className="w-6 h-6 md:w-7 md:h-7 animate-bounce" fill="none" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="arrow-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <path stroke="url(#arrow-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
    </div>
  )
}

export default Main