import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import axios from "axios";
import API from "../api/API";

const SideBar = ({right}) => {
  const role = localStorage.getItem('role');
 const token = localStorage.getItem('token');
  const [doctor, setDoctor] = useState({})
  const [patient, setPatient] = useState({})
const [file, setFile] = useState(null);


console.log(right);


  useGSAP(() => {
    if (right) {
      let tl = gsap.timeline();

      tl.from(".sidebar", {
        opacity: 0,
        x: 200,
        duration: 0.5,
      });

      tl.from(".logOut", {
        opacity: 0,
        x: 50,
      });
    }
  }, [right]);

  const getDoctor = async()=>{
    try {
      const response = await API.get(
        "doctor/me",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      )

      setDoctor(response.data)
     
    
      
      
    } catch (error) {
      alert("error")
    }

  }

  const getPatient = async()=>{
     try {
      const response = await API.get(
        "patient/me",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      )

      setPatient(response.data)
    
      
    } catch (error) {
      alert("error")
    }
  }
    


  useEffect(() => {

  if(role === "DOCTOR"){
    getDoctor();
  }

  if(role === "PATIENT"){
    getPatient();
  }


}, []);

console.log(patient);

const uploadImage = async (selectedFile) => {

  try {

    const formData = new FormData();
    formData.append("file", selectedFile);

    if(role === 'DOCTOR'){
      await API.post(
      "/doctor/upload-profile",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    getDoctor();
    }
    if(role === 'PATIENT'){
      await API.post(
        "/patient/upload-profile",
        formData,
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      )

      getPatient();
    }

    alert("Image Uploaded");

  } catch (error) {

    console.log(error);
    alert("Upload Failed");
  }
};



  const sidebarClass = right
    ? "sidebar fixed top-0 right-0 h-screen w-[60vh] bg-gray-200 mt-18 z-50"
    : "sidebar fixed top-0 -right-[100%] h-screen w-[60vh] bg-gray-200 mt-18 z-50";

  return (
    <>
      {/* ===================== DOCTOR ===================== */}

      {role === "DOCTOR" ? (
      
        <div className={sidebarClass} >
     
          <div className="relative">
            <h2 className="logOut absolute top-150 right-4 w-20 h-9 bg-white text-red-500 rounded flex items-center justify-center hover:bg-gray-300 cursor-pointer"
            
              onClick={()=>{
              localStorage.clear();
              window.location.reload();
             
              
            }}
            >
              log out
            </h2>
          </div>

          <div className="flex flex-col items-center px-6 py-10 overflow-hidden">
            {/* Profile */}

            <div className="relative">
              <img
               src={
               doctor.profileImage
                 ? `http://localhost:8080/uploads/${doctor.profileImage}`
                 : "src/assets/defaultUser.png"
                 }
                className="object-cover w-28 h-28 rounded-full border-4 border-white shadow-xl"
                alt=""
                />

             <label className="absolute bottom-0 right-0 w-10 h-10 rounded-full cursor-pointer bg-[#174EB2] text-white shadow-lg hover:scale-110 duration-200 flex items-center justify-center">

  <i className="ri-camera-line text-lg"></i>

  <input
    type="file"
    accept="image/*"
    hidden
    onChange={(e) => {
      const selectedFile = e.target.files[0];

      if (selectedFile) {
        uploadImage(selectedFile);
      }
    }}
  />

</label>
            </div>

            {/* Name */}

            <div className="mt-6 text-center">
              <h2 className="text-2xl text-[#174EB2] font-bold tracking-wide">
                {doctor.name}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {doctor.specialization}
              </p>
            </div>

            {/* Buttons */}

            <div className="flex flex-col gap-4 w-full mt-5">
              <button className="flex items-center justify-between px-5 py-3 cursor-pointer text-black rounded-2xl bg-white border border-gray-200 shadow-sm hover:bg-[#174EB2] hover:text-white duration-300 group">
                <Link
                  to={"/DoctorDashboard"}
                  className="flex items-center gap-3"
                >
                  <i className="ri-stethoscope-line text-xl"></i>

                  <span className="font-medium">Open dashboard</span>
                </Link>

                <i className="ri-arrow-right-s-line text-2xl group-hover:translate-x-1 duration-200"></i>
              </button>

           

              <Link to={'/doctorProfileUpdate'} className="flex items-center justify-between px-5 py-2 cursor-pointer text-black rounded-2xl bg-white border border-gray-200 shadow-sm hover:bg-[#174EB2] hover:text-white duration-300 group">
                <div className="flex items-center gap-3">
                  <i className="ri-stethoscope-line text-xl"></i>

                  <span className="font-medium">
                    Update profile
                  </span>
                </div>

                <i className="ri-arrow-right-s-line text-2xl group-hover:translate-x-1 duration-200"></i>
              </Link>

             
            </div>
          </div>
        </div>
      ) : role === "PATIENT" ? (
        /* ===================== PATIENT ===================== */

        <div className={sidebarClass}>
          <div className="relative">
            <h2 className="logOut absolute top-150 right-4 w-20 h-9 bg-white text-red-500 rounded flex items-center justify-center hover:bg-gray-300 cursor-pointer"
            
            onClick={()=>{
              localStorage.clear();
              window.location.reload();
              
              
            }}
            >
              log out
            </h2>
          </div>

          <div className="flex flex-col items-center px-6 py-10 overflow-hidden">
            {/* Profile */}

            <div className="relative">
              <img
               src={
               patient.profileImage
                 ? `http://localhost:8080/uploads/${patient.profileImage}`
                 : "src/assets/defaultUser.png"
                 }
                className="object-cover w-28 h-28 rounded-full border-4 border-white shadow-xl"
                alt=""
                />

             <label className="absolute bottom-0 right-0 w-10 h-10 rounded-full cursor-pointer bg-[#174EB2] text-white shadow-lg hover:scale-110 duration-200 flex items-center justify-center">

  <i className="ri-camera-line text-lg"></i>

  <input
    type="file"
    accept="image/*"
    hidden
    onChange={(e) => {
      const selectedFile = e.target.files[0];

      if (selectedFile) {
        uploadImage(selectedFile);
      }
    }}
  />

</label>
            </div>

            {/* Name */}

            <div className="mt-6 text-center">
              <h2 className="text-2xl text-[#174EB2] font-bold tracking-wide">
                {patient.name}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {patient.location}
              </p>
            </div>

            {/* Buttons */}

            <div className="flex flex-col gap-4 w-full mt-5">
              <button className="flex items-center justify-between px-5 py-3 cursor-pointer text-black rounded-2xl bg-white border border-gray-200 shadow-sm hover:bg-[#174EB2] hover:text-white duration-300 group">
                <Link
                  to={"/patient"}
                  className="flex items-center gap-3"
                >
                  <i className="ri-user-line text-xl"></i>

                  <span className="font-medium" 
                  
                 
                  >Open dashboard</span>
                </Link>

                <i className="ri-arrow-right-s-line text-2xl group-hover:translate-x-1 duration-200"></i>
              </button>

              <button className="flex items-center justify-between px-5 py-3 cursor-pointer rounded-2xl text-black bg-white border border-gray-200 shadow-sm hover:bg-[#174EB2] hover:text-white duration-300 group">
                <div className="flex items-center gap-3">
                  <i className="ri-edit-line text-xl"></i>

                  <Link to={'/patientProfileUpdate'} className="font-medium"
                  

                  
                  >
                    Update Information
                  </Link>
                </div>

                <i className="ri-arrow-right-s-line text-2xl group-hover:translate-x-1 duration-200"></i>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default SideBar;