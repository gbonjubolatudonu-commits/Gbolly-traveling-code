import React from 'react'
import Group from '../assets/Group.png'
import double from '../assets/double.png'
import fifty from '../assets/fifty.png'
import sixty from '../assets/sixty.png'
import seventy from '../assets/seventy.png'
import {} from 'lucide-react'
import icon from '../assets/icon.png'
function content() {
  return (
     <div>
       <div className='justify-between flex items-center'>
            <div>
                 <img className='p-3' src={Group} alt=""/>
               </div>
            <div className=' pl-5'>
               <h1 className=' mt-10 text-2xl font-semibold md:text-3xl '>Travel Now And Visit New Very Beautiful <br /> Places</h1>
               <p className='font-medium md:font-bold'>Don't Delay, It's Time For You To Travel Around The World 
                   And Discover Other New And interesting Things✌👌.</p>
                <p className='font-medium '>Lets go around the world and see the work nature</p>
               
               <button className=' cursor-pointer text-white hover:text-green-400
                hover:bg-white rounded-full border border-slate-300 bg-green-500 px-4 py-2 mt-4 transition-all:ease-in-out'>Explore</button>
             </div>
           </div>

           <div className='justify-between flex items-center'>
              <div className='pl-5 ml-6'>
               <h1 className='mt-11 text-2xl font-bold md:text-3xl'>Thing you need  to prepare before traveling</h1>
                 

                <ul className='list-none'>
                 <li>
                   <strong> Best accomodation </strong>
                   <p>we provide the best accomodation for our customers 💖</p>
                  </li>
         
                 <li>
                 <strong>Best food</strong>
                   <p>we provide the best quality food to our customers💖</p>
                 </li>
              
               <li>
               <strong>Best flights </strong>
               <p>we provide the best flying experience from our trusted airline💖</p>
              </li>      
                </ul>
               </div>
                 <div>
                  <img src={double} alt="" />
                 </div>
           </div>
           <div>
            <h1 className='mt-10  mb-5  ml-4 text-2xl font-bold text-green-500 md:text-3xl items-center justify-center flex'>Nice Places For You To Visit And You Will Enjoy</h1>
            <div className='justify-center items-center grid p-4 gap-5 md:grid-cols-2 lg:grid-cols-3 '>
              {/* grid md:grid-cols-2 lg:grid-cols-3 justify-center items-center p-4 gap-5 */}
               <img src={fifty} alt="" />
               <img src={sixty} alt="" />
               <img src={seventy} alt="" />
            </div>
           </div>
          
          <footer  className=' bg-green-400 py-4 '>
          <div> 
            <div className='flex justify-between items-center space-x-10 md:mb-7 mb-10  '>

             <div className='ml-6 mt-6'>
                <h1 className='text-3xl text-white'>travel <span>fun</span></h1>
                <p>Traveling Now Has Fun</p>
                <p>Don't Delay, It's Time For You To Travel Around </p>
                <p> The World And Discover Other New And Interesting Things</p>
                <p>City Views At Night With A Variety Of Entertainment</p>
                <p>Enjoy your night until morning in the city</p>
                <p>  by sharing local entertainment and food  </p>
             </div>
                <div className='mr-6 mt-6'>
                  <h1 className='text-3xl text-white'>travel <span>fun</span></h1>
                <p>Traveling Now Has Fun</p>
                <p>Don't Delay, It's Time For You To Travel Around </p>
                <p> The World And Discover Other New And Interesting Things</p>
                <p>City Views At Night With A Variety Of Entertainment</p>
                <p>Enjoy your night until morning in the city</p>
                <p>  by sharing local entertainment and food  </p>
                   </div>
                
            </div>
          
          
            <div className='bg-black flex md:justify-between md:items-center md:m-10 md:p-8 rounded-md space-x-4 gap-2 p-4 m-5'>
                       <div className='md:mx-4 '>
                           <h1 className='text-white'>Discover Other New And Interesting Places @ tailwindcss 2026</h1>
                       </div>
                           <div className='md:mx-4 '>
                            <img className='cursor-pointer md:w-30 w-20'src={icon}  /> 
                           </div>
                   </div>
          </div>
          </footer>
           </div>
  )
}

export default content
