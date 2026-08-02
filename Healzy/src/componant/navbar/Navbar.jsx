import React, { useState } from 'react'
import { Link, Outlet, Route, Routes } from 'react-router-dom'
import LandingPage from '../LandingPage'
import Login from '../LoginPage/Login'
import SignIn from '../LoginPage/SignIn'
import SideBar from '../sidebar/SideBar'



const Navbar = () => {


  
  const [isLogin, setIsLogin] = useState(
  JSON.parse(JSON.parse(localStorage.getItem("login"))) || false
);
  
    const [count, setCount] = useState(0)
  const [openSidebar, setOpenSidebar] = useState(false)

 function sidebar(){


 setOpenSidebar(!openSidebar)
 
 }

  return (


    <div>
<div className='fixed w-full flex justify-between py-4 bg-white px-10 z-30 text-white items-center select-none border-b border-gray-300 overflow-hidden'>

    <div className="flex items-center">

  <svg viewBox="0 0 260 240" xmlns="http://www.w3.org/2000/svg" className='h-9 w-9'>

    <defs>

      <linearGradient id="greenGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2ED573"/>
        <stop offset="100%" stopColor="#1DB954"/>
      </linearGradient>

      <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#58C3FF"/>
        <stop offset="100%" stopColor="#2693E6"/>
      </linearGradient>

    </defs>

    <path
      d="
      M128 205
      C90 165 45 140 35 95
      C25 50 55 20 95 20
      C130 20 148 45 150 85
      C152 120 145 160 128 205
      Z"
      fill="url(#greenGradient)"
    />

    <path
      d="
      M130 205
      C185 160 225 120 235 85
      C245 45 220 20 185 20
      C155 20 140 38 132 55
      "
      fill="none"
      stroke="url(#blueGradient)"
      strokeWidth="24"
      strokeLinecap="round"
      strokeLinejoin="round"
    />


   <path
  d="M90 75 C100 120,145 145,130 195 C118 155,82 125,90 75 Z"
  fill="white"
/>

  </svg>

  <h2 className='text-2xl ml-1 text-[#174EB2] cursor-default select-none'>healzy</h2 >

  </div>


    <div className='flex gap-15 w-[80vh] bg-[#174cb0] px-14 items-center justify-center py-2 rounded'>
        <Link className= 'hover:text-gray-300 cursor-pointer' to={'/'}>Home</Link>
        <Link className= 'hover:text-gray-300 cursor-pointer' to={'/About'}>About</Link>
        <Link className= 'hover:text-gray-300 cursor-pointer' to={'/Doctors'}>Doctors</Link>
         <Link className= 'hover:text-gray-300 cursor-pointer' to={'/ContactUs'}>Contact Us</Link>
         


       <Outlet />
       
    </div>


    <div>
      <div>
         {!isLogin && (
         <div  className='flex px-10 py-1.5 bg-zinc-400 rounded'>
            <Link className='hover:text-gray-300 cursor-pointer' to={'/Login'}>
            Log in
            </Link>

            <span>/</span>
        
        <Link className='hover:text-gray-300 cursor-pointer'  to={'/SignIn'}>
          sign in
          </Link>

         </div>
           )}
            <Outlet />
      </div>


      <div>
        {isLogin && (
          <div>
            <i className="ri-user-fill rounded-full border px-1 py-1 bg-gray-300 text-black hover:bg-gray-800 hover:text-white cursor-pointer "
            
            onClick={sidebar}
            ></i>
          </div>
        )}
      </div>
    </div>


     {isLogin&&(
       <SideBar
    right={openSidebar}
  />
     )}
    </div>
    </div>
    
  )
}

export default Navbar