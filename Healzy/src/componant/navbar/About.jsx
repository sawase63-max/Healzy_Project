import React from "react";

const About = () => {
  const features = [
    {
      icon: "ri-user-heart-line",
      title: "Expert Doctors",
      desc: "Connect with highly experienced and trusted medical specialists.",
    },

    {
      icon: "ri-calendar-check-line",
      title: "Easy Appointment",
      desc: "Book appointments instantly without waiting in long queues.",
    },

    {
      icon: "ri-hospital-line",
      title: "Modern Clinics",
      desc: "Partnered with top-rated hospitals and clinics near you.",
    },

    {
      icon: "ri-shield-check-line",
      title: "Secure & Trusted",
      desc: "Your medical data and appointments are fully protected.",
    },
  ];

  const stats = [
    {
      number: "25K+",
      label: "Happy Patients",
    },

    {
      number: "500+",
      label: "Expert Doctors",
    },

    {
      number: "120+",
      label: "Hospitals",
    },

    {
      number: "99%",
      label: "Satisfaction",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-[#eef4ff] via-white py-8 to-[#f5f8ff] overflow-hidden">
      
      {/* HERO SECTION */}
      <div className="w-full px-6 md:px-14 pt-12 pb-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT */}
          <div>
            <div className="bg-blue-100 text-[#174EB2] px-5 py-2 rounded-full w-fit text-sm font-semibold">
              About Healzy
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-6 text-gray-900">
              Caring For Your
              <span className="text-[#174EB2]"> Health </span>
              With Modern Technology
            </h1>

            <p className="text-gray-500 text-lg mt-7 leading-8">
              Healzy helps patients connect with trusted doctors,
              schedule appointments instantly, and receive better
              healthcare experiences from anywhere.
            </p>

            <div className="flex gap-5 mt-10">
              
              <button className="bg-[#174EB2] hover:bg-blue-700 transition-all text-white px-8 py-4 rounded-2xl font-semibold shadow-lg cursor-pointer">
                Explore Doctors
              </button>

              <button className="border border-[#174EB2] text-[#174EB2] hover:bg-[#174EB2] hover:text-white transition-all px-8 py-4 rounded-2xl font-semibold cursor-pointer">
                Contact Us
              </button>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">
              {stats.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm"
                >
                  <h2 className="text-3xl font-bold text-[#174EB2]">
                    {item.number}
                  </h2>

                  <p className="text-gray-500 mt-2 text-sm">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            
            {/* Background Circle */}
            <div className="absolute w-125 h-125 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

            <div className="relative z-10">
              
              <img
                src="\src\assets\photo-1651008376811-b90baee60c1f.avif"
                alt=""
                className="w-125 h-162.5 object-cover rounded-[40px] shadow-2xl"
              />

              {/* Floating Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-xl w-65">
                
                <div className="flex items-center gap-4">
                  
                  <div className="bg-green-100 text-green-600 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl">
                    <i className="ri-heart-pulse-fill"></i>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      24/7
                    </h2>

                    <p className="text-gray-500 text-sm">
                      Medical Support
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute top-8 -right-8 bg-[#174EB2] text-white px-6 py-4 rounded-3xl shadow-xl">
                <h2 className="text-2xl font-bold">
                  10+
                </h2>

                <p className="text-sm text-blue-100">
                  Years Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="px-6 md:px-14 py-16">
        
        <div className="text-center">
          
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose Healzy?
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            We provide better healthcare experiences with modern digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7 mt-14">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[30px] p-8 border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 group"
            >
              
              <div className="w-16 h-16 rounded-2xl bg-blue-100 text-[#174EB2] flex items-center justify-center text-3xl group-hover:bg-[#174EB2] group-hover:text-white transition-all">
                <i className={item.icon}></i>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mt-7">
                {item.title}
              </h2>

              <p className="text-gray-500 leading-7 mt-4">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MISSION SECTION */}
      <div className="px-6 md:px-14 py-20">
        
        <div className="bg-white rounded-[40px] p-8 md:p-14 shadow-xl border border-gray-100">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            
            {/* IMAGE */}
            <div className="relative">
              
              <img
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop"
                alt=""
                className="rounded-[35px] h-137.5 w-full object-cover"
              />

              <div className="absolute bottom-8 left-8 bg-white rounded-3xl p-5 shadow-xl">
                <div className="flex items-center gap-4">
                  
                  <div className="bg-blue-100 text-[#174EB2] w-14 h-14 rounded-2xl flex items-center justify-center text-2xl">
                    <i className="ri-user-heart-fill"></i>
                  </div>

                  <div>
                    <h2 className="font-bold text-xl">
                      Patient First
                    </h2>

                    <p className="text-sm text-gray-500">
                      Healthcare with care & trust
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div>
              
              <div className="bg-blue-100 text-[#174EB2] px-5 py-2 rounded-full w-fit text-sm font-semibold">
                Our Mission
              </div>

              <h2 className="text-5xl font-bold leading-tight mt-6 text-gray-900">
                Making Healthcare Simple & Accessible
              </h2>

              <p className="text-gray-500 text-lg leading-8 mt-7">
                Our mission is to bridge the gap between patients and healthcare providers through technology-driven solutions.
              </p>

              <div className="flex flex-col gap-6 mt-10">
                
                <div className="flex items-start gap-4">
                  
                  <div className="w-12 h-12 rounded-2xl bg-[#174EB2] text-white flex items-center justify-center text-xl">
                    <i className="ri-check-line"></i>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      Fast Appointment Booking
                    </h2>

                    <p className="text-gray-500 mt-2">
                      Book your doctor within seconds from anywhere.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  
                  <div className="w-12 h-12 rounded-2xl bg-[#174EB2] text-white flex items-center justify-center text-xl">
                    <i className="ri-check-line"></i>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      Verified Medical Experts
                    </h2>

                    <p className="text-gray-500 mt-2">
                      Consult with trusted and experienced doctors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  
                  <div className="w-12 h-12 rounded-2xl bg-[#174EB2] text-white flex items-center justify-center text-xl">
                    <i className="ri-check-line"></i>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      Secure Healthcare Platform
                    </h2>

                    <p className="text-gray-500 mt-2">
                      Your health information remains safe and encrypted.
                    </p>
                  </div>
                </div>
              </div>

              <button className="mt-10 bg-[#174EB2] hover:bg-blue-700 transition-all text-white px-8 py-4 rounded-2xl font-semibold shadow-lg cursor-pointer">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;