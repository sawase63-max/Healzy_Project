
import React, { useEffect, useState } from "react";
import API from "../api/API";
import { useNavigate } from "react-router-dom";

const PatientProfileUpdate = () => {
  const [patient, setPatient] = useState({
    id:  "",
    name: "",
    email: "",
    phoneNumber: "",
    gender: "",
    age: "",
    bloodGroup: "",
    address: "",
    disease: "",
    profileImage: "",
  });

  const role = localStorage.getItem('role')
  const token = localStorage.getItem("token")
  const login = localStorage.getItem("login")

  let nav = useNavigate
  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

    const getPatient = async()=>{
      try {
       let response = await API.get(
          "/patient/me",
          {
            headers:{
              Authorization: `Bearer ${token}`
            }
          }
        )

        setPatient(response.data);

      } catch (error) {
        alert(error)
      }
    }

    useEffect(()=>{
      if(role === "PATIENT"){
        getPatient();
      }
    },[])
   
  const handleSubmit = async (e) => {
    e.preventDefault();

      try {
        
        let response = await API.put(
          `/patient/updatepatient/${patient.id}`,
          patient,
          {
            headers:{
              Authorization:`Bearer ${token}`
            }
          }
        )

        setPatient({})
        alert("profile updated")
      } catch (error) {
        alert(error)
      }
    

    // API Call Here
  
    // axios.put(`/patient/update/${id}`, patient)

   
  };

  return (
  <div>
    {login &&(<div className="h-[96vh] bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 flex justify-center items-center p-6">

      <div className="w-full h-[95vh] max-w-5xl bg-white rounded-[35px] py-4 shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="h-30 bg-linear-to-r from-[#174EB2] via-blue-600 to-indigo-700 relative py-15">
       <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Update Patient Profile
          </h2>
        
        </div>

        {/* Form */}
        <div className=" px-10 pb-10">

       

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-2"
          >

            <div>
              <label className="text-sm text-gray-500">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={patient.name || ""}
                onChange={handleChange}
                placeholder="Enter Name"
                className="w-full mt-1 p-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={patient.email || "" }
                onChange={handleChange}
                placeholder="Enter Email"
                className="w-full mt-1 p-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            
            <div>
              <label className="text-sm text-gray-500">
                Phone Number
              </label>

              <input
                type="text"
                name="phoneNumber"
                value={patient.phoneNumber || ""}
                onChange={handleChange}
                placeholder="Enter Phone Number"
                className="w-full mt-1 p-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">
                Gender
              </label>

              <select
                name="gender"
                value={patient.gender || ""}
                onChange={handleChange}
                className="w-full mt-1 p-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-500">
                Age
              </label>

              <input
                type="number"
                name="age"
                value={patient.age || ""}
                onChange={handleChange}
                placeholder="Enter Age"
                className="w-full mt-1 p-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">
                Blood Group
              </label>

              <select
                name="bloodGroup"
                value={patient.bloodGroup || ""}
                onChange={handleChange}
                className="w-full mt-1 p-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-500">
                Address
              </label>

              <input
                rows="3"
                name="address"
                value={patient.address || ""}
                onChange={handleChange}
                placeholder="Enter Address"
                className="w-full mt-1 p-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-500">
                Disease / Medical Condition
              </label>

              <input
                rows="3"
                name="disease"
                value={patient.disease || ""}
                onChange={handleChange}
                placeholder="Enter Disease Information"
                className="w-full mt-1 p-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2 flex justify-center mt-2">

              <button
                type="submit"
                className="bg-linear-to-r from-[#174EB2] to-blue-500 text-white px-14 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition-all"
              >
                Update Profile
              </button>

            </div>

          </form>

        </div>
      </div>
    </div>)}


      {
        login &&(
          nav('/login')
        )
      }


  </div>
  );
};

export default PatientProfileUpdate;

