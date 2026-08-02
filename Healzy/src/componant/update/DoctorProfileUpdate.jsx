import React, { useEffect, useState } from 'react'
import API from '../api/API'
import { Link } from 'react-router-dom';

const DoctorProfileUpdate = () => {

  const [file, setFile] = useState(null);

  const login = JSON.parse(localStorage.getItem('login'));
  const token = localStorage.getItem('token');
  const [doctor, setDoctor] = useState({

    name: "",
    age: "",
    gender: "",
    specialization: "",
    qualification: "",
    experience: "",
    consultationFee: "",
    clinicName: "",
    phoneNumber: "",
    address: "",
    bio: "",
    profileImage: "",
    available: true
  });

  // FETCH LOGGED IN DOCTOR
  const getDoctor = async () => {

    try {

      const response = await API.get(
        "/doctor/me",
        {
          headers: {
        Authorization: `Bearer ${token}`
     }
        }
      );

      setDoctor(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  // UPDATE DOCTOR
  const updateDoctor = async (e) => {

    e.preventDefault();

    try {

      const response = await API.put(
       `/doctor/updateDoctor/${doctor.id}`,
        doctor,
        {
            headers: {
      Authorization: `Bearer ${token}`
    }
        }
      );

      setDoctor({});

      alert("Profile Updated");

      console.log(response.data);

    } catch (error) {


      alert("Update Failed");
    }
  };


const uploadImage = async () => {

  if (!file) {
    alert("Please select image");
    return;
  }

  try {

    const formData = new FormData();
    formData.append("file", file);

    const response = await API.post(
      "/doctor/upload-profile",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Image Uploaded Successfully");

    getDoctor();

    console.log(response.data);

  } catch (error) {

  

    alert("Upload Failed");
  }
}


  useEffect(() => {

    getDoctor();

  }, []);

  return (

   <div>
    {login?(
       <div className='w-full min-h-screen bg-[#dff5ff] flex justify-center items-center py-10'>

      <form

        onSubmit={updateDoctor}

        className='w-[90%] md:w-[70%] bg-white rounded-2xl shadow-xl p-10 flex flex-col gap-6'
      >

        <h1 className='text-4xl font-bold text-center text-cyan-700'
        
        >
          Update Doctor Profile
        </h1>

        {/* NAME */}

        <input
          type="text"
          placeholder='Enter Name'
          value={doctor.name || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              name: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* AGE */}

        <input
          type="number"
          placeholder='Enter Age'
          value={doctor.age || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              age: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* GENDER */}

        <select

          value={doctor.gender || ""}

          onChange={(e) =>
            setDoctor({
              ...doctor,
              gender: e.target.value
            })
          }

          className='border-2 p-3 rounded-xl'
        >

          <option value="">Select Gender</option>

          <option value="Male">Male</option>

          <option value="Female">Female</option>

        </select>

        {/* SPECIALIZATION */}

        <input
          type="text"
          placeholder='Specialization'
          value={doctor.specialization || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              specialization: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* QUALIFICATION */}

        <input
          type="text"
          placeholder='Qualification'
          value={doctor.qualification || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              qualification: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* EXPERIENCE */}

        <input
          type="number"
          placeholder='Experience'
          value={doctor.experience || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              experience: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* CONSULTATION FEE */}

        <input
          type="number"
          placeholder='Consultation Fee'
          value={doctor.consultationFee || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              consultationFee: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* CLINIC NAME */}

        <input
          type="text"
          placeholder='Clinic Name'
          value={doctor.clinicName || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              clinicName: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* PHONE */}

        <input
          type="text"
          placeholder='Phone Number'
          value={doctor.phoneNumber || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              phoneNumber: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl'
        />

        {/* ADDRESS */}

        <textarea
          placeholder='Address'
          value={doctor.address || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              address: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl h-24'
        />

        {/* BIO */}

        <textarea
          placeholder='Bio'
          value={doctor.bio || ""}
          onChange={(e) =>
            setDoctor({
              ...doctor,
              bio: e.target.value
            })
          }
          className='border-2 p-3 rounded-xl h-32'
        />

  

      

        {/* AVAILABLE */}

          <div className="flex items-center gap-4">

  <label className="font-medium">
    Available :
  </label>

  <div className="flex items-center gap-3">

    {/* YES */}
    <button
      type="button"
      onClick={() =>
        setDoctor({
          ...doctor,
          available: true
        })
      }
      className={`px-4 py-1 rounded-full border transition-all duration-200
        ${doctor.available
          ? "bg-green-500 text-white border-green-500"
          : "bg-white text-black border-gray-300"
        }`}
    >
      Yes
    </button>

    {/* NO */}
    <button
      type="button"
      onClick={() =>
        setDoctor({
          ...doctor,
          available: false
        })
      }
      className={`px-4 py-1 rounded-full border transition-all duration-200
        ${doctor.available === false
          ? "bg-red-500 text-white border-red-500"
          : "bg-white text-black border-gray-300"
        }`}
    >
      No
    </button>

  </div>

</div>

        {/* BUTTON */}

        <button
          type='submit'
          className='bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl text-xl font-semibold'
       
       
       
       >
          Update Profile
        </button>

      </form>

    </div>
    ):
    (<div className='h-[90vh] flex justify-center items-center py-90'>
      <Link to={'/login'} className='px-20 py-3 bg-black text-white rounded'>go to login</Link>
    </div>)
    }
   </div>
  )
}

export default DoctorProfileUpdate