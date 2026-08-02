import React from 'react'
import { Link } from 'react-router-dom'
import SideBar from './sidebar/SideBar'
import LandingFooter from './LandingFooter'
import doctor1 from "/src/assets/doctor-with-his-arms-crossed-white-background.jpg";
import doctor2 from "/src/assets/photo-1579154204601-01588f351e67.jpg";
import doctor3 from "/src/assets/photo-1559839734-2b71ea197ec2.jpg";
import doctor4 from "/src/assets/pexels-usman-yousaf-708951-6762862.jpg";

const LandingPage = () => {

  const cards = [
     {
    id: 1,
    title: "Instant Video Consultation",
    desc: "Connect with expert doctors within seconds.",
    img: doctor1,
    icon: "ri-video-chat-line"
  },
  {
    id: 2,
    title: "Find Doctors Near You",
    desc: "Book confirmed appointments easily.",
    img: doctor2,
    icon: "ri-hospital-line"
  },
  {
    id: 3,
    title: "Lab Tests",
    desc: "Safe and trusted healthcare tests.",
    img: doctor3,
    icon: "ri-test-tube-line"
  },
  {
    id: 4,
    title: "Surgeries",
    desc: "Professional surgery centers.",
    img: doctor4,
    icon: "ri-heart-pulse-line"
  }
  ]

  return (

    <div className='bg-[#f5f9ff] overflow-hidden text-[#1F2A44]'>

      <SideBar />

      {/* HERO SECTION */}

<div className='w-full h-screen px-20 py-22 '> 
  <div className='relative h-[80vh] w-full bg-white rounded-2xl shadow-t-2 overflow-hidden'> 
    {/* <img src="\src\assets\3.png" className='h-[80vh] w-full object-cover' alt="" /> */} 
    <video src="\src\assets\ld7.mp4" className="absolute top-0 left-0 w-full h-full object-cover" preload="auto" playsInline loop autoPlay muted>
      </video>
       <Link className='absolute z-5 bottom-15 right-[75vh] px-12 py-3 rounded bg-white text-[#174EB2] font-semibold hover:scale-105 duration-300 shadow-lg' to={'/Doctors'}>Book Appointment</Link> 
       
       </div>
        </div>

      {/* STATS */}

      <div className='w-[90%] mx-auto grid grid-cols-4 gap-8 -mt-10 relative z-20'>

        <div className='bg-white rounded-[25px] p-8 shadow-lg border border-[#dbe7ff] text-center hover:-translate-y-2 duration-300'>

          <h2 className='text-5xl font-bold text-[#174EB2]'>
            500+
          </h2>

          <p className='mt-3 text-gray-500 text-lg'>
            Expert Doctors
          </p>

        </div>

        <div className='bg-white rounded-[25px] p-8 shadow-lg border border-[#dbe7ff] text-center hover:-translate-y-2 duration-300'>

          <h2 className='text-5xl font-bold text-[#174EB2]'>
            10K+
          </h2>

          <p className='mt-3 text-gray-500 text-lg'>
            Happy Patients
          </p>

        </div>

        <div className='bg-white rounded-[25px] p-8 shadow-lg border border-[#dbe7ff] text-center hover:-translate-y-2 duration-300'>

          <h2 className='text-5xl font-bold text-[#174EB2]'>
            24/7
          </h2>

          <p className='mt-3 text-gray-500 text-lg'>
            Online Support
          </p>

        </div>

        <div className='bg-white rounded-[25px] p-8 shadow-lg border border-[#dbe7ff] text-center hover:-translate-y-2 duration-300'>

          <h2 className='text-5xl font-bold text-[#174EB2]'>
            99%
          </h2>

          <p className='mt-3 text-gray-500 text-lg'>
            Trusted Care
          </p>

        </div>

      </div>

      {/* SERVICES */}

      <div className='w-full py-28'>

        <div className='text-center'>

          <h1 className='text-6xl font-bold text-[#174EB2]'>
            Healthcare Services
          </h1>

          <p className='mt-5 text-gray-500 text-xl'>
            Everything you need for better healthcare
          </p>

        </div>

        <div className="w-full flex flex-wrap gap-10 justify-center mt-20 px-10">

          {cards.map((card) => (

            <div
              key={card.id}
              className="
                group
                w-77.5
                rounded-[30px]
                overflow-hidden
                bg-white
                shadow-lg
                border border-[#dbe7ff]
                hover:-translate-y-4
                duration-500
              "
            >

              {/* IMAGE */}

              <div className="relative h-60 overflow-hidden">

                <img
                  src={card.img}
                  alt={card.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-110
                    duration-500
                  "
                />

                {/* ICON */}

                <div className='absolute top-5 right-5 w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-md flex items-center justify-center text-[#174EB2] text-3xl shadow-md'>

                  <i className={card.icon}></i>

                </div>

              </div>

              {/* CONTENT */}

              <div className="p-7">

                <h2 className="text-[26px] font-bold leading-8 text-[#174EB2]">

                  {card.title}

                </h2>

                <p className="text-gray-500 mt-4 text-[17px] leading-7">

                  {card.desc}

                </p>

                <button
                  className="
                    mt-7
                    px-6
                    py-3
                    rounded-xl
                    bg-[#174EB2]
                    text-white
                    font-medium
                    hover:bg-[#21A8D1]
                    duration-300
                  "
                >
                  Learn More
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* WHY CHOOSE US */}

      <div className='w-[90%] mx-auto py-20'>

        <div className='bg-white rounded-[40px] p-16 shadow-xl border border-[#dbe7ff]'>

          <div className='text-center'>

            <h1 className='text-6xl font-bold text-[#174EB2]'>
              Why Choose Healzy?
            </h1>

            <p className='mt-5 text-gray-500 text-xl'>
              Trusted healthcare with modern technology
            </p>

          </div>

          <div className='grid grid-cols-3 gap-10 mt-20'>

            <div className='bg-[#f5f9ff] rounded-[30px] p-10 hover:-translate-y-3 duration-300 border border-[#dbe7ff]'>

              <div className='w-18 h-18 rounded-2xl bg-[#174EB2] text-white flex items-center justify-center text-4xl'>

                <i className="ri-user-heart-line"></i>

              </div>

              <h2 className='mt-8 text-3xl font-bold text-[#174EB2]'>
                Trusted Doctors
              </h2>

              <p className='mt-5 text-gray-500 text-lg leading-8'>
                Verified specialists with years of experience.
              </p>

            </div>

            <div className='bg-[#f5f9ff] rounded-[30px] p-10 hover:-translate-y-3 duration-300 border border-[#dbe7ff]'>

              <div className='w-18 h-18 rounded-2xl bg-[#174EB2] text-white flex items-center justify-center text-4xl'>

                <i className="ri-time-line"></i>

              </div>

              <h2 className='mt-8 text-3xl font-bold text-[#174EB2]'>
                Instant Booking
              </h2>

              <p className='mt-5 text-gray-500 text-lg leading-8'>
                Book appointments anytime with one click.
              </p>

            </div>

            <div className='bg-[#f5f9ff] rounded-[30px] p-10 hover:-translate-y-3 duration-300 border border-[#dbe7ff]'>

              <div className='w-18 h-18 rounded-2xl bg-[#174EB2] text-white flex items-center justify-center text-4xl'>

                <i className="ri-shield-check-line"></i>

              </div>

              <h2 className='mt-8 text-3xl font-bold text-[#174EB2]'>
                Secure Platform
              </h2>

              <p className='mt-5 text-gray-500 text-lg leading-8'>
                Safe and secure healthcare for everyone.
              </p>

            </div>

          </div>

        </div>

      </div>

      <LandingFooter />

    </div>
  )
}

export default LandingPage