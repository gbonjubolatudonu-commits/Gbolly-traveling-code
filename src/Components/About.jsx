import React, { useState } from 'react'
import double from '../assets/double.png'
import hat from '../assets/hat.jpg'
import { useNavigate } from 'react-router-dom'
import { Menu } from 'lucide-react'
// import { useNavigate } from 'react-router-dom'

function About() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div>
      <div className='flex justify-between items-center  bg-green-600 p-3'>
        <h1 className='font-bold m-3 text-white text-2xl'>TRAVELING FUN</h1>
          <div className='hidden md:block '> 
           <div className='flex gap-6  justify-center items-center '>   
            <p className='text-green-400 cursor-pointer'>Home</p>
            <p className=' hover:text-green-400 cursor-pointer text-white'>Packages</p>
            <p className=' hover:text-green-400 cursor-pointer text-white' >About </p>
            <p  className=' hover:text-green-400 cursor-pointer text-white'>Contact </p>
     </div>
    </div>
       <button className='md:hidden block text-white focus:outline-none cursor-pointer' onClick={() => setIsOpen(!isOpen)}>
           {isOpen? <Menu /> : <Menu />}
       </button>
         
      </div>
      {isOpen &&(
         <div className='absolute right-0 w-2/5 bg-green-400 shadow-md md:hidden  '>
           <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white  ml-5'>Home</p>
            <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white ml-5'>Package</p>
            <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white ml-5'>About</p>
            <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white  ml-5'>Contact</p>

         </div>

      )}
          {/* <h1 className='  flex justify-center items-center mt-10 text-2xl font-semibold md:text-3xl text-green-500'> **Our Story**</h1> */}
        {/* <div className='justify-between flex items-center gap-4'> */}
             {/* <img   className='mt-4 ml-5 w-100' src={double} alt="" /> */}

                 <h1 className='  flex justify-center items-center mt-10 text-2xl font-semibold md:text-3xl text-green-500 mb-4'>Our Story</h1>
                <div className='justify-center items-center flex  font-normal'>
                 <div>
                   <p className=' font-normal  md:font-medium ml-4 md:text-2xl'>
                    We built [Brand] to help you skip the stress and find those moments faster.
                    We’re [Your Brand], a team of travel nerds based in Lagos who believe trips 
                    should feel like stories, not checklists. We plan trips that actually fit you
                     — no tourist traps, no rushed schedules, just the good stuff.
                    It started with one missed flight and a perfect sunset in Accra. 
                    We realized travel isn’t about perfect plans — it’s about real moments. 
                   </p>
                 </div>
                </div>

         
                   <h1 className=' mt-4 text-3xl text-green-600 ml-5 md:text-4xl flex justify-center items-center mb-4'>Our Mission</h1>
                 <div className=' justify-center items-center flex  font-normal'>
                <div>
                   <p className=' font-normal  md:font-medium ml-4 md:text-2xl'>

                    <p>Local-first guides  We work with locals, not just tour operators.<br />You get the food, music, and spots Google doesn’t know yet </p>
                    <p>No hidden fees The price you see is also the price you pay. We hate surprise charges too.</p>
                    <p>24/7 support Flight canceled at 2am? We’re awake. Your trip doesn’t pause, and neither do we</p>
                    <p>To make travel simple, personal, and unforgettable for every Nigerian traveler. 
                    Whether it’s a weekend in Calabar or 2 weeks in Dubai, we handle the 
                    logistics so you can handle the memories.</p> 
                   </p>
                 </div>
        </div>

    </div>
  )
}
export default About
