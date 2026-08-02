
import React from 'react'
import DoctorProfileUpdate from './update/DoctorProfileUpdate'

const LandingFooter = () => {
  return (

    <div className='w-full bg-[#174EB2] text-white mt-20 overflow-hidden'>

      {/* Middle CTA Section */}

      <div className='w-[90%] mx-auto bg-linear-to-r from-[#21a8d1] to-[#0f6cbf] rounded-[40px] px-16 py-14 flex items-center justify-between translate-y-16 shadow-2xl'>

        <div>

          <h1 className='text-5xl font-bold leading-tight'>
            Find The Best <br />
            Doctors Near You
          </h1>

          <p className='mt-5 text-lg text-gray-200 w-[70%] leading-8'>
            Book appointments instantly with experienced doctors and get the best healthcare services from trusted specialists.
          </p>

        </div>

        <div className='flex gap-5'>

          <button className='px-8 py-4 rounded-2xl bg-white text-[#174EB2] font-semibold hover:scale-105 duration-300 shadow-lg'>
            Book Appointment
          </button>

          <button className='px-8 py-4 rounded-2xl border border-white text-white font-semibold hover:bg-white hover:text-[#174EB2] duration-300'>
            Explore Doctors
          </button>

        </div>

      </div>

      {/* Main Footer */}

      <div className='pt-40 pb-12'>

        <div className='w-[90%] mx-auto grid grid-cols-4 gap-10'>

          {/* Logo */}

          <div>

            <h1 className='text-4xl font-bold'>
              healzy
            </h1>

            <p className='mt-5 text-gray-300 leading-7'>
              Connecting patients with trusted doctors for better healthcare experiences and smarter medical consultations.
            </p>

            <div className='flex gap-4 mt-6 text-2xl'>

              <i className="ri-facebook-fill hover:text-[#21a8d1] cursor-pointer duration-200"></i>

              <i className="ri-instagram-line hover:text-[#21a8d1] cursor-pointer duration-200"></i>

              <i className="ri-twitter-x-line hover:text-[#21a8d1] cursor-pointer duration-200"></i>

              <i className="ri-linkedin-fill hover:text-[#21a8d1] cursor-pointer duration-200"></i>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h2 className='text-2xl font-semibold'>
              Quick Links
            </h2>

            <div className='flex flex-col gap-4 mt-6 text-gray-300'>

              <a href="" className='hover:text-white duration-200'>Home</a>
              <a href="" className='hover:text-white duration-200'>About</a>
              <a href="" className='hover:text-white duration-200'>Doctors</a>
              <a href="" className='hover:text-white duration-200'>Contact Us</a>

            </div>

          </div>

          {/* Services */}

          <div>

            <h2 className='text-2xl font-semibold'>
              Services
            </h2>

            <div className='flex flex-col gap-4 mt-6 text-gray-300'>

              <a href="" className='hover:text-white duration-200'>Online Consultation</a>
              <a href="" className='hover:text-white duration-200'>Appointment Booking</a>
              <a href="" className='hover:text-white duration-200'>Emergency Care</a>
              <a href="" className='hover:text-white duration-200'>Medicine Delivery</a>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h2 className='text-2xl font-semibold'>
              Contact
            </h2>

            <div className='flex flex-col gap-5 mt-6 text-gray-300'>

              <div className='flex items-center gap-3'>
                <i className="ri-map-pin-line text-xl"></i>
                <p>Indore, Madhya Pradesh</p>
              </div>

              <div className='flex items-center gap-3'>
                <i className="ri-phone-line text-xl"></i>
                <p>+91 9876543210</p>
              </div>

              <div className='flex items-center gap-3'>
                <i className="ri-mail-line text-xl"></i>
                <p>support@healzy.com</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className='border-t border-white/20 py-5 text-center text-gray-300'>

        © 2026 healzy. All Rights Reserved.

      </div>



    </div>
  )
}

export default LandingFooter

