import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import LocationSearch from '../Location/LocationSearch'
import API from '../api/API'

const SignIn = () => {

let nav =   useNavigate();

  const [name, setName] = useState('')
   const [email, setemail] = useState('')
    const [password, setPassword] = useState('')
     const [role, setRole] = useState('PATIENT')
   

  const patientRegister = async ()=>{

    try {
      const response = API.post(

        "http://localhost:8080/patient/register"
        ,
       { name,
        email,
        password,
        role}
      )

      nav('/login')
      alert("registerd")
    } catch (error) {
      alert(error)
    }
  }

  return (
     <div  className='w-full h-screen flex items-center justify-end-safe bg-[url("C:\Users\HP\OneDrive\Desktop\F-Project\Healzy\src\assets\famous-doctors-in-history.gif")] object-cover'>

     <form className='h-[75vh] w-[70vh] mt-5  bg-[#91d5e6] rounded-2xl flex flex-col items-center gap-15 mr-30'
     
     onSubmit={(e)=>{

      e.preventDefault();
      patientRegister();

     }}
     
     >
      <div className='mt-5 flex flex-col' >
        <h2 className='text-3xl font-semibold'>Sign in</h2>
        <h2 className='text-sm'>are you a doctor? <Link to={'/DoctorSignIn'} className='text-yellow-600'>register here</Link></h2>
      </div>

   <div className='flex flex-col items-center gap-2'>

     <div>
        
       <input type="text" placeholder='Enter name'  className='px-20 py-2 border-2 bg-white text-black rounded-xl'
       
       onChange={(dets)=>{setName(dets.target.value)}}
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
        
       <input type="text" placeholder='Enter email'  className='px-20 py-2 border-2 bg-white text-black rounded-xl'
       
        onChange={(dets)=>{setemail(dets.target.value)}}
       />
     <div><small className='text-red-600 collapse'>invalid email</small></div>
    </div>
    <div>
       <input type="password" placeholder='Enter password' className='px-20 py-2 border-2 bg-white text-black rounded-xl'
       
        onChange={(dets)=>{setPassword(dets.target.value)}}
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

export default SignIn