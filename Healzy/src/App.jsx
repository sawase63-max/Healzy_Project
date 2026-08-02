import React from 'react'
import 'remixicon/fonts/remixicon.css'

import LandingPage from './componant/LandingPage'
import Navbar from './componant/navbar/Navbar'
import { Route, Routes, useParams } from 'react-router-dom'
import About from './componant/navbar/About'
import Doctors from './componant/navbar/Doctors'
import ContactUs from './componant/navbar/ContactUs'
import Login from './componant/LoginPage/Login'
import SignIn from './componant/LoginPage/SignIn'
import DoctorSignIn from './componant/LoginPage/DoctorSignIn'
import LocationSearch from './componant/Location/LocationSearch'
import DoctorDetail from './componant/DoctorDetail.jsx'
import DoctorDashboard from './componant/dashboard/DoctorDashboard.jsx'
import DoctorProfileUpdate from './componant/update/DoctorProfileUpdate.jsx'
import Patient from './componant/dashboard/Patient.jsx'
import PatientProfileUpdate from './componant/update/PatientProfileUpdate.jsx'



function App() {


 
  
  return (
   <div className='h-screen w-full'>

    <Navbar />


    <Routes >
      <Route path='/' element={<LandingPage/>} />
      <Route path='/About' element={<About/>} />
      <Route path='/doctors' element={<Doctors/>} />
      <Route path='/ContactUs' element={<ContactUs/>} />
      
   
         <Route path='/Login' element={<Login/>} />
        <Route path='/SignIn' element={<SignIn/>} />
         <Route path='/DoctorSignIn' element={<DoctorSignIn/>} />

         <Route path='/DoctorDashboard' element={<DoctorDashboard />} />
         <Route path='/doctorProfileUpdate' element={<DoctorProfileUpdate />}></Route>


         <Route path='/patient' element={<Patient />}></Route>
         <Route path='/patientProfileUpdate' element={<PatientProfileUpdate />}></Route>

    </Routes>


      {/* <DoctorDetail /> */}

      {/* <LocationSearch /> */}

</div>  

 
  )
}

export default App