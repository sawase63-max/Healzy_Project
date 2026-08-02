import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import LocationSearch from '../Location/LocationSearch'
import axios from 'axios'

const DoctorSignIn = () => {


  let nav = useNavigate()

  const [name, setName] = useState('')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
    const [role, setRole] = useState('DOCTOR')


 
  

  const registerDoctor = async () => {

        try {

            const response = await axios.post(

                "http://localhost:8080/doctor/register",

                {
                    name,
                    email,
                    password,
                    role
                }
            );

            nav('/login')
           alert("doctor registered")

        } catch (error) {

            console.log(error);
        }
    };
  return (
    
     <div  className='w-full h-screen flex items-center justify-end-safe bg-[url("C:\Users\HP\OneDrive\Desktop\F-Project\Healzy\src\assets\famous-doctors-in-history.gif")] object-cover'>

     <form className='h-[75vh] w-[70vh] mt-5  bg-[#91d5e6] rounded-2xl flex flex-col items-center gap-15 mr-30' 
     onSubmit={(dets)=>{
      dets.preventDefault();

      registerDoctor();
       
     }} >
      <div className='mt-5 flex flex-col' >
        <h2 className='text-3xl font-semibold'>Doctor Sign in</h2>
   
      </div>

   <div className='flex flex-col items-center gap-2'>

     <div>
        
       <input type="text" placeholder='Enter name'  className='px-20 py-2 border-2 bg-white text-black rounded-xl shadow-md outline-none'
       
       onChange={(dets)=>{
        setName(dets.target.value)
       }}
       
       />
     <div><small className='text-red-600 collapse'>invalid name</small></div>
    </div>
     <div>
        
     

    </div>
   {/* <div>
        <LocationSearch />
        <div><small className='text-red-600 collapse '>location needed</small></div>
    </div> */}
    <div>
        
       <input type="text" placeholder='Enter email'  className='px-20 py-2 border-2 bg-white text-black rounded-xl shadow-md outline-none'
       
        onChange={(dets)=>{
        setEmail(dets.target.value)
       }}
       />
     <div><small className='text-red-600 collapse'>invalid email</small></div>
    </div>

 
    <div>
       <input type="password" placeholder='Enter password' className='px-20 py-2 border-2 bg-white text-black rounded-xl shadow-md outline-none'
       
        onChange={(dets)=>{
        setPassword(dets.target.value)
       }}

       />
         <div><small className='text-red-600 collapse'>invalid pasword</small></div>
        <div>
         
          <div>
            <hr />
             <Link to='/Login' className='text-sm ml-36 hover:text-white '>log in</Link>
          </div>
        </div>
    </div>
     <input type="submit" placeholder='Log in' className='px-20 py-2 bg-black text-white mt-3 border-2 hover:bg-zinc-800 cursor-pointer rounded-xl' />

   </div>
     </form>
    </div>
  )
}

export default DoctorSignIn