
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/API";

const Patient = () => {
  const nav = useNavigate();

  const token = localStorage.getItem("token");
  const isLogin = localStorage.getItem("login");
  const role = localStorage.getItem("role");
const [patient, setPatient] = useState({})



  const getPatient = async()=>{
    try{
      let response = await API.get(
        "/patient/me",
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      )

      setPatient(response.data)


      console.log("Asdsdsds");
      
      console.log(patient);
      

    }
    catch(error){
      alert(error)
    }
  }


useEffect(()=>{
  if (role === 'PATIENT') {
    getPatient();
  }
},[])

  const appointments = [
    {
      doctorName: "Raj Sharma",
      specialization: "Cardiologist",
      date: "10 June 2026",
      time: "10:00 AM",
      hospital: "City Hospital",
      doctorImage: "https://i.pravatar.cc/150?img=11",
    },
    {
      doctorName: "Priya Patel",
      specialization: "Dermatologist",
      date: "15 June 2026",
      time: "02:00 PM",
      hospital: "Apollo Hospital",
      doctorImage: "https://i.pravatar.cc/150?img=12",
    },
    {
      doctorName: "Amit Verma",
      specialization: "Neurologist",
      date: "20 June 2026",
      time: "11:30 AM",
      hospital: "Care Hospital",
      doctorImage: "https://i.pravatar.cc/150?img=13",
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!isLogin) {
    return (
      <div className="h-screen flex flex-col justify-center items-center gap-5">
        <h2 className="text-3xl font-bold">Please Login First</h2>

        <Link
          to="/Login"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl"
        >
          Go To Login
        </Link>
      </div>
    );
  }

  if (role !== "PATIENT") {
    return (
      <div className="h-screen flex justify-center items-center">
        <h2 className="text-3xl font-bold text-red-500">
          Access Denied
        </h2>
      </div>
    );
  }

  return (
    <div className=" w-full h-screen bg-[#eef2ff]">
      <div className="absolute z-40 w-full h-screen  bg-white p-5 flex gap-6 shadow-xl rounded-3xl">

        {/* Sidebar */}
        <div className="w-64 bg-[#174EB2] rounded-[30px] text-white flex flex-col justify-between p-5">

          <div>
            <div className="flex flex-col items-center mt-3">
              <img
                src={
                  patient.profileImage
                    ? `http://localhost:8080/uploads/${patient.profileImage}`
                    : "src/assets/defaultUser.png"
                }
                alt=""
                className="w-24 h-24 rounded-full border-4 border-white object-cover"
              />

              <h2 className="mt-4 text-xl font-bold">
                {patient.name}
              </h2>

              <p className="text-sm text-blue-100">
                Patient
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3">

              <button className="bg-white text-[#174EB2] px-5 py-3 rounded-2xl flex items-center gap-3 font-semibold">
                <i className="ri-dashboard-fill"></i>
                Dashboard
              </button>

              <button className="hover:bg-blue-600 px-5 py-3 rounded-2xl flex items-center gap-3">
                <i className="ri-calendar-line"></i>
                Appointments
              </button>

              <button className="hover:bg-blue-600 px-5 py-3 rounded-2xl flex items-center gap-3">
                <i className="ri-file-list-3-line"></i>
                Prescriptions
              </button>

              <button className="hover:bg-blue-600 px-5 py-3 rounded-2xl flex items-center gap-3">
                <i className="ri-message-2-line"></i>
                Messages
              </button>
            </div>
          </div>

          <button
            className="hover:bg-blue-600 px-5 py-3 rounded-2xl flex items-center gap-3"
            onClick={() => {
              localStorage.clear();
              nav("/");
              window.location.reload();
            }}
          >
            <i className="ri-logout-box-r-line"></i>
            Logout
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1">

          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-800">
              Patient Dashboard
            </h1>

            <div className="flex items-center gap-6">
              <i className="ri-notification-3-line text-2xl cursor-pointer"
              
              ></i>

              <Link
                to="/"
                className="border rounded-full px-3 py-1"
              >
                X
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-5 mt-8">

            <div className="bg-[#f8faff] rounded-3xl p-6">
              <p className="text-gray-400">Appointments</p>
              <h2 className="text-4xl font-bold mt-2 text-[#174EB2]">
                {appointments.length}
              </h2>
            </div>

            <div className="bg-[#f8faff] rounded-3xl p-6">
              <p className="text-gray-400">Doctors Visited</p>
              <h2 className="text-4xl font-bold mt-2 text-[#174EB2]">
                5
              </h2>
            </div>

            <div className="bg-[#f8faff] rounded-3xl p-6">
              <p className="text-gray-400">Prescriptions</p>
              <h2 className="text-4xl font-bold mt-2 text-[#174EB2]">
                12
              </h2>
            </div>

          </div>

          {/* Content */}
          <div className="grid grid-cols-3 gap-6 mt-8">

            {/* Appointments */}
            <div className="col-span-2 h-[65vh] bg-[#f8faff] rounded-[30px] p-6 overflow-auto">

              <h2 className="text-xl font-bold text-gray-700 mb-4">
                Upcoming Appointments
              </h2>

              <div className="flex flex-col gap-3">

                {appointments.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedIndex(index)}
                    className="bg-white rounded-2xl p-4 flex justify-between items-center cursor-pointer shadow-sm"
                  >

                    <div className="flex gap-4 items-center">
                      <img
                        src={item.doctorImage}
                        alt=""
                        className="w-14 h-14 rounded-full object-cover border-2 border-black"
                      />

                      <div>
                        <h3 className="font-semibold">
                          Dr. {item.doctorName}
                        </h3>

                        <p className="text-sm text-gray-400">
                          {item.specialization}
                        </p>
                      </div>
                    </div>

                    <h2 className="font-bold text-[#174EB2]">
                      {item.time}
                    </h2>

                  </div>
                ))}

              </div>
            </div>

            {/* Doctor Details */}
            <div className="bg-white h-[65vh] rounded-[30px] px-9 shadow-sm">

              <div className="flex flex-col items-center">

                <img
                  src={appointments[selectedIndex].doctorImage}
                  alt=""
                  className="w-24 h-24 rounded-full border-4 border-black"
                />

                <h2 className="mt-1 text-2xl font-bold">
                  Dr. {appointments[selectedIndex].doctorName}
                </h2>

                <p className="text-gray-400">
                  {appointments[selectedIndex].specialization}
                </p>

              </div>

              <div className="mt-8 space-y-5">

                <div>
                  <p className="text-gray-400">Date</p>
                  <h3 className="font-semibold">
                    {appointments[selectedIndex].date}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-400">Time</p>
                  <h3 className="font-semibold">
                    {appointments[selectedIndex].time}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-400">Hospital</p>
                  <h3 className="font-semibold">
                    {appointments[selectedIndex].hospital}
                  </h3>
                </div>

              </div>

              <div className="flex gap-2 mt-8">

                <button className="flex-1 bg-[#174EB2] text-white py-3 rounded-2xl">
                  Video Call
                </button>

                <button className="flex-1 border border-[#174EB2] text-[#174EB2] py-3 rounded-2xl">
                  Chat
                </button>

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Patient;

