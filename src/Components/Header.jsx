import React, { useState } from 'react'
// import Group from '../assets/Group.png'
import Content from './Content'
import { NavLink, useNavigate } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import {useAuth} from '../lib/context'
import { Menu } from 'lucide-react'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons/faChevronDown'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronCircleDown, faChevronCircleRight } from '@fortawesome/free-solid-svg-icons'
// import About from './About'
// import bag from '../assets/bag.jpg'


const getUserInitial = (user) => {
    const name = user?.user_metadata?.full_name || user?.email || '';
   const segments = name.split(/[@.\s]+/).filter(Boolean);
   if (segments.length === 0) return '';
   if (segments.length === 1) return segments[0].slice(0,2).toUpperCase();
   return `${segments[0][0]}${segments[1][0]}`.toUpperCase();
  }
function Header() {
      const navigate = useNavigate();
      const [isOpen, setIsOpen] = useState(false);
      const [isLoggingOut, setIsLoggingOut] = useState(false);
      const { user } = useAuth();
    
    
        const handleLogout = async () => {
          setIsLoggingOut(true);
         try {
           await supabase.auth.signOut();
           navigate('/login');
          } catch(error){
            console.warn('Error signing out', error);
          } finally{
            setIsLoggingOut(false)
          }
      };
  return (
     <div>
    {/* style={{backgroundImage:`url(${bag})`}} */}

      <div className='flex justify-between items-center  bg-green-600 p-3'>
        <h1 className='font-bold m-3 text-white text-2xl'>TRAVELING FUN</h1>
        
        <div className='hidden md:block'>
          <div className='ml-7 items-stretch justify-between'>

          <ul className='flex text-white items-center gap-10'>
            <NavLink to='/home' className={({isActive}) =>
              `hover:text-green-500 transition duration-200 ease-in ${isActive ? 'text-black font-bold text-xl' :""}`
          }>Home</NavLink>

              <NavLink to='/home/package' className={({isActive}) =>
              `hover:text-green-500 transition duration-200 ease-in  hover:font-semibold ${isActive ? 'text-white font-bold text-xl' :""}`
            }>Package</NavLink>

              <NavLink to='/about' className={({isActive}) => 
                  `hover:text-green-500 transition duration-200 ease-in hover:font-semibold ${isActive ? 'text-white font-bold text-xl' : ""}`
              }> About</NavLink>
              

                <NavLink to='/Contact' className={({isActive}) =>
                  `hover:text-green-500 transition duration-200 ease-in hover:font-semibold ${isActive ? 'text-white font-bold text-xl' : ""}`
            }> Contact</NavLink>
             
             <span className='text-white'>
              <FontAwesomeIcon icon={faChevronCircleRight} className='text-white' />
              <FontAwesomeIcon icon={faChevronCircleDown} className='text-white' />
             </span>
          </ul>
            </div>
         {/* <div className='flex gap-3 mt-3 justify-center  items-center font-semibold'>
          <p className='cursor-pointer text-white' >Home</p>
          <p className='cursor-pointer text-white'>Package</p>
          <p className='cursor-pointer text-white' onClick={() => navigate ('/About')}>About</p>
         <p className='cursor-pointer text-white'>Contact</p> */}
         {/* </div>  */}
       </div>
 
       <div>

          {user ? (
            <div className='hidden items-center gap-3 md:flex'>
              <div className='flex h-11 w-11 items-center justify-center rounded-full bg-green-600
              text-sm font-semibold text-white shadow-lg shadow-blue-500/20'>
                {getUserInitial(user)}
              </div>


             <button 
             onClick={handleLogout}
             disabled={isLoggingOut}
             className='rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold 
             text-green-600 transition hover:bg-green-500 disabled:cursor-not-allowed 
             disabled:opacity-60'
             >
              {isLoggingOut ?  'Signing out...' : 'Logout'}
             </button>
            </div>

    ) : (
           <div className=' hidden items-center gap-3 md:flex '>
              <button
                onClick={() => navigate('/login')}
                className='rounded-full border border-slate-300 bg-white px-4
                py-2 text-sm font-semibold
                text-green-500 transition hover:bg-emerald-50'
                >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className='rounded-full bg-green-700 px-4 py-2 text-sm font-semibold text-white 
                shadow-lg shadow-emerald-500/20 transition hover:bg-green-500'
                >
                Create account
              </button>
            </div>
          )}
        
          </div>
           <button className='md:hidden block text-white  cursor-pointer focus:outline-none ' onClick={() => setIsOpen(!isOpen) }>
            {isOpen  ? <Menu /> : <Menu />}
           </button>
    </div>

        {isOpen &&(
          <div className='absolute right-0 w-2/5 bg-green-400 shadow-md md:hidden'>
            <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white  ml-5'>Home</p>
            <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white ml-5'>Package</p>
            <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white ml-5'>About</p>
            <p className='text-white p-1 hover:bg-green-600 transition-all ease-in-out border-b border-white  ml-5'>Contact</p>
            <div>
              <button className='border mr-2 px-4 bg-white text-green-500 cursor-pointer p-2 mt-3 hover:bg-green-400 hover:text-white mb-2 rounded-full  ml-5' onClick={() => navigate('/register')}>Login</button>
            </div>
          </div>
          
        )}
        {/* <About /> */}
    <Content />
    </div>
  )
}

export default Header
