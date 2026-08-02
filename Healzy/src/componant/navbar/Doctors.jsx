import React, { useEffect, useState } from "react";
import defaultUser from "../../assets/defaultUser.png";
import API from "../api/API";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";

const Doctors = () => {

  const [doctors, setDoctors] = useState([])
  const [sreachDoctor, setSreachDoctor] = useState([])

  const [length, setLength] = useState(0)
  const [display, setDiplay] = useState('collapse')
  const [profile, setProfile] = useState({})
  const [bookAppointment, setBookAppointment] = useState({})
  const [bookDispaly, setBookDispaly] = useState('collapse')
  const login = localStorage.getItem('login')

  const [patient, setPatient] = useState({})
  const role = localStorage.getItem('role')
  const token = localStorage.getItem('token')

  let nav = useNavigate();

  const [time, setTime] = useState("09:00")
  const [mode, setMode] = useState('Online')
  const [apointmentRequest, setApointmentRequest] = useState(false)

  let rate = 0;
  let patients = 0;

  useEffect(() => {

    const getDoctors = async () => {

      try {

        const response = await API.get(
          "/doctor/getdoctors"
        );



        setDoctors(response.data);
        setSreachDoctor(response.data);

        setLength(doctors.length);

      } catch (error) {

        console.log(error);

      }
    };

    getDoctors();




    const getPatient = async () => {

      if (role === 'PATIENT') {

        try {
          let response = await API.get(
            "/patient/me",
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          )

          setPatient(response.data)
        }
        catch (error) {

        }
      }

    }

    if (role === 'PATIENT') {
      getPatient();
    }

  }, []);


 useGSAP(() => {

  if (apointmentRequest) {

    // gsap.fromTo(
    //   ".apointment",
    //   {
    //     y: -100,
    //     opacity: 0
    //   },
    //   {
    //     y: 0,
    //     opacity: 1,
    //     duration: 0.5
    //   }
    // );

    gsap.to(".apointment", {
      y: -100,
      opacity: 0,
      duration: 0.5,
      delay: 2,
      onComplete: () => {
        setApointmentRequest(false);
      }
    });

  }

}, [apointmentRequest]);



  return (
    <div className="min-h-screen w-full bg-linear-to-br from-[#eef4ff] via-white to-[#f3f7ff] px-4 md:px-10 py-18">


      {/* apointment send page */}
     {apointmentRequest &&( <div className="apointment fixed top-20 right-2/5 z-99 px-4 py-3 bg-green-100 rounded-xl shadow-lg">
  <h2 className="text-green-800">
    Appointment Request Successfully Sent
  </h2>
</div>)}

      {/* profile */}
      <div className={`fixed w-[160vh] ml-40 h-screen flex justify-center items-center bg-white/10 backdrop-blur-2xl p-6 rounded-lg ${display} `}

        onClick={() => { setDiplay('collapse') }}
      >




        <div className=" w-[80vh] h-screen " >
          <div className=" rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

            <div className="h-28 bg-linear-to-r from-[#174EB2] to-blue-400 flex justify-end px-10 py-7">
              <h1 className="bg-white text-black h-9 rounded-full w-9 border cursor-pointer text-2xl text-center"

                onClick={() => { setDiplay('collapse') }}
              >X</h1></div>

            <div className="flex justify-center -mt-14">
              <img
                src={
                  profile.profileImage
                    ? `http://localhost:8080/uploads/${profile.profileImage}`
                    : "src/assets/defaultUser.png"
                }
                alt=""
                className="w-28 h-28 object-cover rounded-full border-4 border-white shadow-lg"
              />
            </div>

            <div className="flex justify-center bg-white py-6">
              <div className="flex flex-col gap-4 px-8 w-full">

                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {profile.name}
                  </h2>

                  <p className="inline-block text-sm text-[#174EB2] font-semibold bg-blue-100 px-4 py-1 rounded-full mt-2">
                    {profile?.specialization}
                  </p>
                </div>


                <p className="text-gray-500 text-sm text-center">
                  <span className="font-semibold text-[#174EB2]">
                    {profile?.experience}
                  </span>{" "}
                  Years Experience
                </p>




                <div className="flex items-center gap-3 text-gray-700 text-sm bg-gray-50 p-3 rounded-xl">
                  <i className="ri-book-line text-[#174EB2] text-lg"></i>
                  <span>MBBS, MS (Orthopedics)</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700 text-sm bg-gray-50 p-3 rounded-xl">
                  <i className="ri-mail-line text-[#174EB2] text-lg"></i>
                  <span> {profile?.email}</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700 text-sm bg-gray-50 p-3 rounded-xl">
                  <i className="ri-phone-line text-[#174EB2] text-lg"></i>
                  <span>{profile?.phoneNumber}</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700 text-sm bg-gray-50 p-3 rounded-xl">
                  <i className="ri-map-pin-line text-[#174EB2] text-lg"></i>
                  <span>{profile?.clinicName}, {profile?.address}</span>
                </div>






                <div className="flex justify-center mt-2">
                  <button className="py-3 px-20 rounded-xl bg-blue-600 text-white font-medium hover:scale-101 hover:bg-blue-700 transition"

                    onClick={() => {



                      if (profile.available) {


                        setBookDispaly('visible')

                        setBookAppointment(
                          { ...profile }
                        )

                      }

                    }}
                  >
                    Book Appointment
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>



      {/* booking profile */}
      <div className={`fixed w-[160vh] ml-40 h-screen flex justify-center items-center bg-white/10 backdrop-blur-2xl p-6 rounded-lg ${bookDispaly} `}


      >




        <div className=" w-[80vh] h-screen  " >
          <div className=" rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

            <div className="h-28 bg-linear-to-r from-[#174EB2] to-blue-400 flex justify-end px-10 py-7">
              <h1 className="bg-white text-black h-9 rounded-full w-9 border cursor-pointer text-2xl text-center"

                onClick={() => { setBookDispaly('collapse') }}
              >X</h1></div>

            <div className="flex justify-center -mt-14">
              <img
                src={
                  bookAppointment.profileImage
                    ? `http://localhost:8080/uploads/${bookAppointment.profileImage}`
                    : "src/assets/defaultUser.png"
                }
                alt=""
                className="w-28 h-28 object-cover rounded-full border-4 border-white shadow-xl"
              />
            </div>

            <div className="flex justify-center bg-white py-8 rounded-t-3xl">
              <div className="flex flex-col gap-6 px-8 w-full">

                <div className="text-center">

                  <h2 className="text-2xl font-bold text-gray-800">
                    {bookAppointment?.name}
                  </h2>

                  <p className="inline-block text-sm text-[#174EB2] font-semibold bg-blue-100 px-4 py-1 rounded-full mt-2">
                    {bookAppointment?.specialization}
                  </p>
                </div>

                {/* Available Time */}
                <div className="bg-gray-50 rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-4">
                    <i className="ri-time-line text-[#174EB2] text-xl"></i>
                    <h2 className="font-semibold text-lg text-gray-800">
                      Available Time
                    </h2>
                  </div>

                  <select className="grid grid-cols-2 gap-3 px-16 py-2 bg-gray-300 rounded-2xl mt-4"

                    onChange={(e) => {
                      setTime(e.target.value)
                    }}
                  >
                    <option value="09:00" className="py-3 rounded-xl border-2 border-white bg-blue-600 hover:bg-blue-700 text-white font-medium hover:scale-105 transition">
                      09:00 AM
                    </option>

                    <option value="11:00" className="py-3 rounded-xl border-2 border-white bg-blue-600 hover:bg-blue-700 text-white font-medium hover:scale-105 transition">
                      11:00 AM
                    </option>

                    <option value="13:00" className="py-3 rounded-xl border-2 border-white bg-blue-600 hover:bg-blue-700 text-white font-medium hover:scale-105 transition">
                      01:00 PM
                    </option>

                    <option value="15:00" className="py-3 rounded-xl border-2 border-white bg-blue-600 hover:bg-blue-700 text-white font-medium hover:scale-105 transition">
                      03:00 PM
                    </option>
                  </select>

                  <select className="grid grid-cols-2 gap-3 px-16 py-2 bg-gray-300 rounded-2xl mt-4"

                    onChange={(e) => {
                      setMode(e.target.value)
                    }}
                  >

                    <option >
                      Online
                    </option>

                    <option>
                      Offline
                    </option>
                  </select>
                </div>

                <button className="py-3 rounded-xl bg-blue-600 text-white font-medium hover:scale-101 hover:bg-blue-700 transition"


                  onClick={async () => {
                    try {

                      // apointment request
                      await API.post(
                        "/appointment/patientRequests",
                        {
                          doctorId: bookAppointment.id,
                          disease: patient?.disease || "problem",
                          mode: mode,
                          appointmentTime: time,
                          appointmentDate: new Date().toISOString().split("T")[0]
                        },
                        {
                          headers: {
                            Authorization: `Bearer ${token}`
                          }
                        }
                      );

                      // setsentApprovel("visible")
                      setBookDispaly("collapse");
                      setApointmentRequest(true);

                    } catch (error) {
                      console.log(error);
                    }


                  }}
                >
                  Book Appointment
                </button>

              </div>
            </div>

          </div>

        </div>
      </div>

      <div className="flex flex-col gap-3 mb-10 py-5">
        <h1 className="text-4xl font-bold text-[#174EB2]">
          Find Trusted Doctors
        </h1>

        <p className="text-gray-500 text-lg">
          Book appointments with experienced specialists near you.
        </p>
      </div>

      <div className="w-full bg-white rounded-3xl shadow-sm border border-gray-100 p-4 flex flex-col md:flex-row gap-4 mb-10">

        <input
          type="text"
          placeholder="Search doctors, clinics..."
          className="flex-1 border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:border-[#174EB2]"

          onChange={(e) => {
            if (e.target.value.length > 2) {
              let findDoctor = doctors.filter((val, idx) => {

                if (val.name.toLowerCase().includes(e.target.value.toLowerCase())) {

                  if (e.target.value !== " ") {


                    return val;

                  }
                }



              })

              setSreachDoctor(findDoctor);



            }
            else {
              setSreachDoctor(doctors)
            }
          }}

        />

        {/* <select className="border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:border-[#174EB2]">
          <option>All Specializations</option>
          <option>Dentist</option>
          <option>Cardiologist</option>
          <option>Neurologist</option>
        </select>

        <button className="bg-[#174EB2] hover:bg-blue-700 transition-all text-white px-8 py-3 rounded-2xl font-semibold cursor-pointer">
          Search
        </button> */}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {sreachDoctor.map((doctor) => {




          rate = Math.floor(Math.random() * 11) + 90
          patients = Math.floor(Math.random() * 100)
          return (
            <div
              key={doctor.id}
              className="bg-white rounded-[30px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300"
            >






              <div className="p-7 flex flex-col lg:flex-row gap-7">

                {/* Left */}
                <div className="flex gap-5 flex-1">

                  <img
                    src={
                      doctor.profileImage
                        ? `http://localhost:8080/uploads/${doctor.profileImage}`
                        : "src/assets/defaultUser.png"
                    }
                    alt=""
                    className="w-28 h-28 rounded-3xl object-cover border-4 border-[#edf3ff]"
                  />

                  <div className="flex flex-col gap-2">

                    <div>
                      <h2 className="text-2xl font-bold text-[#174EB2]">
                        {doctor.name}
                      </h2>

                      <p className="text-sm text-[#174EB2] font-medium bg-blue-50 w-fit px-3 py-1 rounded-full mt-2">
                        {doctor.specialization}
                      </p>
                    </div>

                    <p className="text-gray-500 text-sm">
                      Experience: {doctor.experience} years
                    </p>

                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <i className="ri-map-pin-line text-[#174EB2]"></i>
                      {doctor.address}
                    </div>

                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <i className="ri-hospital-line text-[#174EB2]"></i>
                      {doctor.clinicName}
                    </div>

                    <div className="flex items-center gap-3 mt-2">
                      <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {rate}% Recommended
                      </div>

                      <span className="text-sm text-gray-500">
                        {patients} Patients
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right */}
                <div className="lg:w-55 flex flex-col justify-between border-t lg:border-l lg:border-t-0 border-gray-100 pt-5 lg:pt-0 lg:pl-6">

                  <div className="flex flex-col gap-3">

                    <div>
                      <p className="text-gray-400 text-sm">
                        Consultation Fee
                      </p>

                      <h2 className="text-3xl font-bold text-[#174EB2]">
                        ₹{doctor.consultationFee}
                      </h2>
                    </div>

                    <div
                      className={`w-fit px-4 py-2 rounded-full text-sm font-semibold ${doctor.available
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                        }`}
                    >
                      {doctor.available
                        ? "Available Today"
                        : "Not Available"}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 mt-6">

                    <button
                      className={`w-full py-3 rounded-2xl font-semibold transition-all ${doctor.available
                        ? "bg-[#174EB2] hover:bg-blue-700 text-white cursor-pointer"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed"
                        }`}

                      onClick={() => {

                        if (login) {
                          if (doctor.available) {



                          setBookAppointment(
                            { ...doctor }
                          )

                          setBookDispaly('visible')


                        }
                        }
                        else
                        {
                          nav('/login')
                        }
                      }}
                    >
                      Book Appointment
                    </button>

                    <button className="border border-[#174EB2] text-[#174EB2] hover:bg-[#174EB2] hover:text-white transition-all w-full py-3 rounded-2xl font-semibold cursor-pointer"

                      onClick={() => {



                        setProfile({
                          ...doctor,
                          rate: rate,
                          patients: patients
                        })
                        setDiplay('visible')
                      }}
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Doctors;