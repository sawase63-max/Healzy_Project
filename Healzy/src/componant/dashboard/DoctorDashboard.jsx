import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/API";

const DoctorDashboard = () => {

  const [index, setIndex] = useState(-1)
  const [notification, setNotification] = useState(false)
  const [notificationCard, setNotificationCard] = useState(false)
  const [count, setcount] = useState(0)

  let nav = useNavigate();

  // useGSAP(()=>{

  //     gsap.from('.DDash',{

  //         opacity:0,
  //         duration:0.4,
  //         delay:0.2,

  //     })
  // })




  const [right, setRight] = useState(false)
  const isLogin = localStorage.getItem('login');
  const token = localStorage.getItem('token')

  const [doctor, setdoctor] = useState({})
  const [pendingAppointments, setPendingAppointments] = useState([]);

const [appointments, setAppointments] = useState([])




  const getPendingAppointments = async () => {
  try {

    const response = await API.get(
      "/appointment/pending",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setPendingAppointments(response.data);

  } catch (error) {
    console.log(error);
  }
};

const acceptAppointment = async (id) => {

  try {

    await API.put(
      `/appointment/accept/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

   

    getPendingAppointments();
    getConfirmedAppointments();

  } catch (error) {

    console.log(error);

  }
};


const getConfirmedAppointments = async () => {

  try {

    const response = await API.get(
      "/appointment/confirmed",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setAppointments(response.data);

  } catch (error) {

    console.log(error);

  }
};

  useEffect(() => {
    const getDoctor = async () => {
      try {

        let response = await API.get(
          "/doctor/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setdoctor(response.data)



      } catch (error) {
        console.log(error);
      }
    }

    
    //   try {

    //     const response = await API.get(
    //       "/appointment/pending",
    //       {
    //         headers: {
    //           Authorization: `Bearer ${token}`
    //         }
    //       }
    //     );

    //     console.log(response.data);

    //     setPendingAppointments(response.data);

    //   } catch (error) {
    //     alert(error);
    //   }
    // };

    getDoctor();
    getPendingAppointments();
    getConfirmedAppointments();

    


  }, [])

  useEffect(() => {
  setNotification(pendingAppointments.length > 0);
}, [pendingAppointments]);

const appointmentCount= appointments.length

  
  
  return (
    <div>
      {isLogin && (
        <div className={right ? "DDash min-h-screen w-full bg-[#eef2ff]  absolute z-40 right-full" : "DDash min-h-screen w-full bg-[#eef2ff]  absolute z-40 right-0"}>
          <div className="w-full h-screen bg-white p-5 flex gap-6 shadow-xl">
            {notificationCard && (
              <div>


                {/* notification */}
                <div className="absolute right-5  top-15 overflow-auto h-[75vh] flex flex-col ">
                  {pendingAppointments.map((item) => (

                    <div
                      key={item.id}
                      className="bg-white rounded-2xl p-4 mt-3 shadow-md border border-gray-200 hover:shadow-lg transition-all"
                    >

                      <div className="flex items-center gap-3">

                        <img
                          src={
                            item.patient?.profileImage
                              ? `http://localhost:8080/uploads/${item.patient.profileImage}`
                              : `https://ui-avatars.com/api/?name=${item.patient?.name}`
                          }
                          alt=""
                          className="w-12 h-12 rounded-full object-cover"
                        />

                        <div className="flex-1">

                          <h2 className="font-bold text-gray-800">
                            {item.patient?.name}
                          </h2>

                          <p className="text-sm text-red-500">
                            {item.disease}
                          </p>

                        </div>

                        <div className="text-right">

                          <p className="text-xs text-gray-500">
                            Appointment
                          </p>

                          <h3 className="font-semibold text-[#174EB2]">
                            {item.appointmentTime}
                          </h3>

                        </div>

                      </div>

                      <div className="flex gap-2 mt-4">

                        <button
                          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-all"
                          onClick={() => acceptAppointment(item.id)}
                        >
                          <i className="ri-check-line text-lg"></i>
                          Accept
                        </button>

                        <button
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-all"
                        >
                          <i className="ri-close-line text-lg"></i>
                          Reject
                        </button>

                      </div>

                    </div>

                  ))}


                </div>

              </div>
            )}
            {/* Sidebar */}
            <div className="w-62.5 bg-[#174EB2] rounded-[30px] text-white flex flex-col justify-between p-5">

              <div>
                {/* Doctor */}
                <div className="flex flex-col items-center mt-3">
                  <img
                    src={
                      doctor.profileImage
                        ? `http://localhost:8080/uploads/${doctor.profileImage}`
                        : "src/assets/defaultUser.png"
                    }
                    alt=""
                    className="w-24 h-24 rounded-full border-4 border-white object-cover"
                  />

                  <h2 className="mt-4 text-xl font-bold">
                    {doctor.name}
                  </h2>

                  <p className="text-sm text-blue-100">
                    {doctor.specialization}
                  </p>
                </div>

                {/* Menu */}
                <div className="mt-10 flex flex-col gap-3">

                  <button className="bg-white text-[#174EB2] px-5 py-3 rounded-2xl flex items-center gap-3 font-semibold">
                    <i className="ri-dashboard-fill"></i>
                    Dashboard
                  </button>

                  <button className="hover:bg-blue-600 transition-all px-5 py-3 rounded-2xl flex items-center gap-3">
                    <i className="ri-calendar-line"></i>
                    Schedule
                  </button>

                  <button className="hover:bg-blue-600 transition-all px-5 py-3 rounded-2xl flex items-center gap-3">
                    <i className="ri-user-3-line"></i>
                    Patients
                  </button>

                  <button className="hover:bg-blue-600 transition-all px-5 py-3 rounded-2xl flex items-center gap-3">
                    <i className="ri-message-2-line"></i>
                    Messages
                  </button>

                  <button className="hover:bg-blue-600 transition-all px-5 py-3 rounded-2xl flex items-center gap-3">
                    <i className="ri-medicine-bottle-line"></i>
                    Medicines
                  </button>
                </div>
              </div>

              {/* Logout */}
              <button className="hover:bg-blue-600 transition-all px-5 py-3 rounded-2xl flex items-center gap-3"

                onClick={() => {
                  localStorage.clear();
                  nav('/')
                  window.location.reload();
                }}
              >
                <i className="ri-logout-box-r-line"></i>
                Logout
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1">

              {/* Top */}
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-800">
                  Dashboard
                </h1>


                {/* notification */}
                <div className="flex items-center gap-6 text-gray-500">
                  <i className="relative ri-notification-3-line text-2xl cursor-pointer"

                    onClick={() => {                     
                    
                      setNotification(false);
                      setNotificationCard(prev => !prev);
                    }}
                  >
                    {notification && (<div className="absolute bottom-0 w-2 h-2 bg-red-500 rounded-full
                "></div>)}


                  </i>
                  <Link className="text-xl cursor-pointer border-2 rounded-full px-2 items-center " to={'/'}>X</Link>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-5 mt-8">

                <div className="bg-[#f8faff] rounded-3xl p-6">
                  <p className="text-gray-400 text-sm">Patients</p>
                  <h2 className="text-4xl font-bold mt-2 text-[#174EB2]">
                    300 
                  </h2>
                </div>

                <div className="bg-[#f8faff] rounded-3xl p-6">
                  <p className="text-gray-400 text-sm">Income</p>
                  <h2 className="text-4xl font-bold mt-2 text-[#174EB2]">
                    2,111
                  </h2>
                </div>

                <div className="bg-[#f8faff] rounded-3xl p-6">
                  <p className="text-gray-400 text-sm">Appointments</p>
                  <h2 className="text-4xl font-bold mt-2 text-[#174EB2]">
                    {appointmentCount}
                  </h2>
                </div>

                <div className="bg-[#f8faff] rounded-3xl p-6">
                  <p className="text-gray-400 text-sm">Treatments</p>
                  <h2 className="text-4xl font-bold mt-2 text-[#174EB2]">
                    202
                  </h2>
                </div>
              </div>

              {/* Bottom */}
              <div className="grid grid-cols-3 gap-6 mt-8">

                {/* Appointment List */}
                <div className="col-span-2 h-[65vh] bg-[#f8faff] rounded-[30px] p-6 overflow-auto">

                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-700">
                      Today Appointment
                    </h2>


                  </div>

                  <div className="mt-4 flex flex-col gap-3  ">
                   {appointments.map((item, index) => (
  <div
    key={item.id}
  
    onClick={() => setIndex(index)}
    className="bg-white rounded-2xl p-2 flex items-center justify-between shadow-sm cursor-pointer"
  >
    <div className="flex items-center gap-4">

      <img
        src={
          item.patient?.profileImage
            ? `http://localhost:8080/uploads/${item.patient.profileImage}`
            : "/src/assets/defaultUser.png"
        }
        alt=""
        className="w-14 h-14 rounded-full object-cover"
      />

      <div>
        <h3 className="font-semibold text-gray-800">
          {item.patient?.name}
        </h3>

        <p className="text-sm text-gray-400">
          {item.disease}
        </p>
      </div>

    </div>

    <h2 className="text-lg font-bold text-[#174EB2]">
      {item.appointmentTime}
    </h2>

  </div>
))}
                  </div>
                </div>

                {/* Patient Details */}
                {appointments.map((val, idx) => {
                  if (index === idx) {
                    return <div className="bg-white h-[65vh] rounded-[30px] p-6 shadow-sm " key={idx}>

                      <div className="flex flex-col items-center">
                        <img
                          src={`http://localhost:8080/uploads/${val.patient.profileImage}`||"/src/assets/defaultUser.png"}
                          alt=""
                          className="w-24 h-24 rounded-full object-cover"
                        />

                        <h2 className="mt-4 text-2xl font-bold text-gray-800">
                          {val.patient.name}
                        </h2>

                        <p className="text-gray-400 text-center mt-2 text-sm">
                          {val.patient.address}
                        </p>
                      </div>

                      {/* Info */}
                      <div className="grid grid-cols-2 gap-2 mt-8">

                        <div>
                          <p className="text-gray-400 text-sm">Age</p>
                          <h3 className="font-semibold mt-1">
                            {val.patient.age}
                          </h3>
                        </div>

                        <div>
                          <p className="text-gray-400 text-sm">bloodGroup</p>
                          <h3 className="font-semibold mt-1">
                            {val.patient.bloodGroup}
                          </h3>
                        </div>

                        <div>
                          <p className="text-gray-400 text-sm">Height</p>
                          <h3 className="font-semibold mt-1">
                            {val.patient.height}
                          </h3>
                        </div>

                        <div>
                          <p className="text-gray-400 text-sm">Weight</p>
                          <h3 className="font-semibold mt-1">
                            {val.patient.weight}
                          </h3>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-3 mt-4">
                        <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm">
                          {val.disease}
                        </span>

                        {/* <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                  Hypertension
                </span>

                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm">
                  Diabetes
                </span> */}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-3 mt-4">

                        <button className="flex-1 bg-[#174EB2] text-white py-3 rounded-2xl font-semibold">
                          Call
                        </button>

                        <button className="flex-1 border border-[#174EB2] text-[#174EB2] py-3 rounded-2xl font-semibold">
                          Chat
                        </button>
                      </div>
                    </div>

                  }
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {!isLogin && (
        <div className=" h-screen w-full flex flex-col gap-8 justify-center items-center px-9">

          <h2 className="text-3xl">please login first</h2>
          <Link to={'/Login'} className="px-20 py-3 bg-blue-600 rounded-2xl ">  go to login</Link>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;