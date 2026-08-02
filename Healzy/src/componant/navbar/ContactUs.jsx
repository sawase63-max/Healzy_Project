import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-linear-to-br py-8 from-[#eef4ff] via-white to-[#f5f8ff] px-6 md:px-14 flex items-center justify-center">
      
      <div className="w-full h-[91vh] bg-white rounded-b-[40px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        
        {/* LEFT SIDE */}
        <div className="bg-[#174EB2] relative p-10 md:p-14 flex flex-col justify-between overflow-hidden">
          
          {/* BG BLUR */}
          <div className="absolute -top-25 -right-25 w-75 h-75 bg-blue-400 opacity-30 blur-3xl rounded-full"></div>

          <div className="relative z-10">
            
            <div className="bg-white/20 backdrop-blur-md text-white px-5 py-2 rounded-full w-fit text-sm font-semibold">
              Contact Healzy
            </div>

            <h1 className="text-5xl font-bold text-white leading-tight mt-8">
              Let’s Talk About Your Health
            </h1>

            <p className="text-blue-100 text-lg leading-8 mt-7">
              Need help with appointments, doctors, or healthcare services?
              Our support team is always ready to help you.
            </p>

            {/* INFO */}
            <div className="flex flex-col gap-6 mt-12">
              
              <div className="flex items-center gap-5">
                
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl text-white">
                  <i className="ri-phone-fill"></i>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Call Us
                  </h2>

                  <p className="text-blue-100 mt-1">
                    +91 xxxxx 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl text-white">
                  <i className="ri-mail-fill"></i>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Email
                  </h2>

                  <p className="text-blue-100 mt-1">
                    support@healzy.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl text-white">
                  <i className="ri-map-pin-fill"></i>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Location
                  </h2>

                  <p className="text-blue-100 mt-1">
                     Indore
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM CARD */}
          <div className="relative z-10 mt-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 flex items-center gap-5">
            
            <div className="w-16 h-16 rounded-2xl bg-white text-[#174EB2] flex items-center justify-center text-3xl">
              <i className="ri-customer-service-2-fill"></i>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                24/7 Support
              </h2>

              <p className="text-blue-100 mt-1">
                Fast & Friendly Assistance
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-10 md:p-14 flex flex-col justify-center">
          
          <div>
            <h2 className="text-5xl font-bold text-gray-900">
              Send Message
            </h2>

            <p className="text-gray-500 text-lg mt-5">
              Fill the form below and we’ll get back to you quickly.
            </p>
          </div>

          {/* FORM */}
          <form className="mt-12 flex flex-col gap-7">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <input
                type="text"
                placeholder="Full Name"
                className="bg-[#f7faff] border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-[#174EB2]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="bg-[#f7faff] border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-[#174EB2]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <input
                type="text"
                placeholder="Phone Number"
                className="bg-[#f7faff] border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-[#174EB2]"
              />

              <input
                type="text"
                placeholder="Subject"
                className="bg-[#f7faff] border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-[#174EB2]"
              />
            </div>

            <textarea
              rows="6"
              placeholder="Write your message..."
              className="bg-[#f7faff] border border-gray-200 rounded-2xl px-5 py-4 outline-none resize-none focus:border-[#174EB2]"
            ></textarea>

            <button className="bg-[#174EB2] hover:bg-blue-700 transition-all text-white py-4 rounded-2xl font-semibold text-lg shadow-lg cursor-pointer">
              Send Message
            </button>
          </form>

          {/* SOCIAL */}
          <div className="flex gap-4 mt-10">
            
            <button className="w-14 h-14 rounded-2xl bg-[#f7faff] text-[#174EB2] hover:bg-[#174EB2] hover:text-white transition-all text-2xl">
              <i className="ri-facebook-fill"></i>
            </button>

            <button className="w-14 h-14 rounded-2xl bg-[#f7faff] text-[#174EB2] hover:bg-[#174EB2] hover:text-white transition-all text-2xl">
              <i className="ri-instagram-line"></i>
            </button>

            <button className="w-14 h-14 rounded-2xl bg-[#f7faff] text-[#174EB2] hover:bg-[#174EB2] hover:text-white transition-all text-2xl">
              <i className="ri-twitter-x-line"></i>
            </button>

            <button className="w-14 h-14 rounded-2xl bg-[#f7faff] text-[#174EB2] hover:bg-[#174EB2] hover:text-white transition-all text-2xl">
              <i className="ri-linkedin-fill"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;