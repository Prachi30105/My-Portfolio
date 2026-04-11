import React from 'react'
import Card from './Card';
import { FaCode, FaProjectDiagram } from 'react-icons/fa';
import about from '../assets/about.png'

const About = () => {
  return (
//     <div className='bg-white text-black p-20' id='about'>
//         <div className='container mx-auto px-8 md:px-16 lg:px-24'>
//         <h2 className='text-4xl font-bold text-center mb-12'>About Me</h2>
//         <div className='flex flex-col md:flex-row items-center md:space-x-12'>
//             {/* <img src={about} alt="" className='w-72 h-80 object-cover mb-8 md:mb-0'/> */}
//             <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-6 leading-tight">
//               Passionate Web Developer &amp; Tech Creator
//             </h1>
//             <p className="text-xl md:text-2xl text-gray-700 text-center max-w-2xl mx-auto mb-6">
//               With over 1 year of experience in web development, I specialize in building modern, responsive websites and applications using <span className='font-semibold text-blue-600'>React</span>, <span className='font-semibold text-yellow-600'>JavaScript</span>, and other cutting-edge technologies.
//             </p>
//             <p className="text-xl md:text-2xl text-gray-700 text-center max-w-2xl mx-auto mb-10">
//               I am passionate about creating seamless user experiences and continuously learning new skills to stay ahead in the tech industry.
//             </p>
//              <div className='flex-1'>
//             {/* <p className='text-lg mb:8'>
//                 Hello! I'm Prachi, a passionate web developer with a keen interest in creating dynamic and responsive web applications. I love exploring new technologies and continuously improving my skills. In my free time, I enjoy reading tech blogs and contributing to open-source projects.
//             </p>
//              */}
//             <div className='space-y-4'>
//                 <div className='flex items-center'>
//                   <label htmlFor="htmlandcss" className='w-2/12'>HTML & CSS</label>
//                   <div className='grow bg-gray-800 rounded-full h-2.5'>
//                     <div className='bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-10/12'>
//                     </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className='space-y-4'>
//                 <div className='flex items-center'>
//                   <label htmlFor="htmlandcss" className='w-2/12'>React Jx</label>
//                   <div className='grow bg-gray-800 rounded-full h-2.5'>
//                     <div className='bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-11/12'>
//                     </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className='space-y-4'>
//                 <div className='flex items-center'>
//                   <label htmlFor="htmlandcss" className='w-2/12'>Node Js</label>
//                   <div className='grow bg-gray-800 rounded-full h-2.5'>
//                     <div className='bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-5/12'>
//                     </div>
//                     </div>
//                   </div>
//                 </div>
//                 <div className='mt-12 flex justify-between text-center'>
//                   <div>
//                     <h3 className='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>0</h3>
//                     <p>Fresher</p>
//                   </div>
//                    <div>
//                     <h3 className='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>5</h3>
//                     <p>Projects Completed</p>
//                   </div>
//                    <div>
//                     <h3 className='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>1+</h3>
//                     <p>Happy Clients</p>
//                   </div>
//                 </div>
//             </div>
//             </div>
//           </div>
//         </div>


  <section id="about" className="min-h-screen flex items-center justify-center bg-[#f8f9fc] dark:bg-gray-900 px-6 py-12">
    <div className="max-w-4xl w-full flex flex-col items-center justify-center mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About</h2>
      <div className="grid md:grid-cols-2 gap-12 w-full items-center justify-center">
        {/* Left Content */}
        <div className="space-y-6 flex flex-col items-center justify-center text-center">
          <h3 className="text-2xl md:text-2xl font-bold text-gray-900 dark:text-white">
            Passionate Web Developer & Tech Creator
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            With over 1 year of experience in web development, I specialize in building modern, responsive websites and applications using React, JavaScript, and other cutting-edge technologies.
          </p>
          <p className="text-md text-gray-600 dark:text-gray-400">
            I am passionate about creating seamless user experiences and continuously learning new skills to stay ahead in the tech industry.
          </p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center">
            <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform  transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full dark:from-gray-700 dark:to-gray-900 dark:text-yellow-300'>Get in touch</button>
            <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform  transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full dark:from-gray-700 dark:to-gray-900 dark:text-yellow-300'>Download Resume</button>
          </div>
        </div>
        <div className="space-y-6">
          <Card
            icon={<FaCode />}
            title="Web Development"
            description="Creating responsive websites and web applications with modern frameworks."
          />
          {/* <Card
            icon="👤"
            title="UI/UX Design"
            description="Designing intuitive user interfaces and seamless user experience."
          /> */}
          <Card
            icon={<FaProjectDiagram />}
            title="Project Management"
            description="Leading projects from conception to completion with agile methodologies."
          />
        </div>
      </div>
    </div>
  </section>
  );
}



 

export default About