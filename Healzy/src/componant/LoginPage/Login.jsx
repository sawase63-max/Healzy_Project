import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api/API'

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState("DOCTOR");

  const [loginError, setLoginError] = useState("collapse")
  let nav = useNavigate();

  const loginUser = async () => {

    try {

      let endpoint = "";

      // role ke basis par API select
      if(role === "DOCTOR"){
        endpoint = "/doctor/doctorLogin";
      }
      else{
        endpoint = "/patient/login";
      }

      const response = await API.post(
        endpoint,
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "role",
        response.data.role
      );

      localStorage.setItem(
        "login",
        JSON.stringify(true)
      );

      nav('/');
      window.location.reload();

    } catch (error) {

      localStorage.setItem(
        "login",
        JSON.stringify(false)
      );

     setLoginError("visible")
    }
  };

  return (

    <div className='w-full h-screen flex items-center justify-end-safe bg-[url("C:\Users\HP\OneDrive\Desktop\F-Project\Healzy\src\assets\famous-doctors-in-history.gif")] object-cover'>

      <form
        className='h-[75vh] w-[70vh] mt-5  bg-[#91d5e6] rounded-2xl flex flex-col items-center gap-15 mr-30'
        onSubmit={(e) => {
          e.preventDefault();
          loginUser();
        }}
      >

        <div className='mt-5'>
          <h2 className='text-3xl font-semibold'>
            Login
          </h2>
        </div>

        <div className='flex flex-col items-center gap-6'>

        
          <select
            className='px-20 py-2 rounded-xl bg-white'
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="DOCTOR">
              Doctor
            </option>

            <option value="PATIENT">
              Patient
            </option>
          </select>

        <div className='flex flex-col gap-5'>
          
          <input
            type="email"
            placeholder='Enter email'
            className='px-20 py-2 border-2 bg-white text-black rounded-xl'
            onChange={(e) => setEmail(e.target.value)}
          />
        

          
         <div>
           <input
            type="password"
            placeholder='Enter password'
            className='px-20 py-2 border-2 bg-white text-black rounded-xl'
            onChange={(e) => setPassword(e.target.value)}
          />

          <div ><small className={`text-red-600 ${loginError} `}>invalid (password or password)</small></div>
         </div>
        </div>
          <Link
            to='/forget'
            className='text-sm hover:text-white'
          >
            forget password?
          </Link>

          <Link
            to='/SignIn'
            className='text-sm hover:text-white'
          >
            not registered?
          </Link>

          <input
            type="submit"
            value='Login'
            className='px-20 py-2 bg-black text-white mt-3 border-2 hover:bg-zinc-800 cursor-pointer rounded-xl'
          />

        </div>

      </form>

    </div>
  )
}

export default Login