import React from 'react'
import { FaEnvelope, FaPhone, FaMapMarkedAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className='bg-white text-black dark:bg-gray-900 dark:text-white p-20' id='contact'>
            <div className='container mx-auto px-8 md:px-16 lg:px-24'>
            <h2 className='text-4xl font-bold text-center mb-12'>Contact Me</h2>
            <div className='flex flex-col md:flex-row items-center md:space-x-12'>
                 <div className='flex-1'>
                    <h3>Lets's Talk</h3>
                    <p>I'm always open to discussing new projects and opportunities. Feel free to reach out! i'm open to discuss  web devlopment  projexts or partnership  opportunities.</p>
                    <div className='mb-4 mt-8'>
                    <FaEnvelope className='inline-block text-green-400 mr-2'/>

                        <a href="mailto:your-email@example.com" className='hover:underline'>Prachipatel30105@gmail.com</a>
                    </div>
                    <div className='mb-4'>
                        <FaPhone className='inline-block text-green-400 mr-2'/>
                       <span>+7045756588</span>
                    </div>
                    <div className='mb-4'>
                        <FaMapMarkedAlt className='inline-block text-green-400 mr-2'/>
                        <span>Street, City, Country</span>
                    </div>
                 </div>   
                    <div className='flex-1 w-full'>
                        <form className='space-y-4'>
                            <div>
                                <label htmlFor="name" className='block mb-2 text-center'>Your Name</label>
                                <input type="text" id="name" className='w-full p-2 rounded bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-green-400 text-black dark:text-white' placeholder='Enter Your Name' />
                            </div>
                            <div>
                                <label htmlFor="email" className='block mb-2 text-center'>Your Email</label>
                                <input type="text" id="email" className='w-full p-2 rounded bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-green-400 text-black dark:text-white' placeholder='Enter Your Email' />
                            </div>
                            <div>
                                <label htmlFor="message" className='block mb-2 text-center'>Your Message</label>
                                <textarea id="message" className='w-full p-2 rounded bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-green-400 text-black dark:text-white' rows="5" placeholder='Enter Your Message'></textarea  >
                            </div>

                            <div className='flex justify-center'>
                              <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white transform transition-transform duration-300 hover:scale-105 px-8 py-2 rounded-full'>Send Message</button>
                            </div>
                        </form>
                </div>
            </div>
            </div>
    </div>
  )
}

export default Contact