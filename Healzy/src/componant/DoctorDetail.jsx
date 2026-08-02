import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const MOCK_DOCTORS = [
  { id: 1, name: "Dr. Sarah Jenkins", specialty: "Cardiologist", exp: 12, rate: "$150", bio: "Dr. Jenkins specializes in advanced adult cardiovascular health, heart failure prevention, and lipidology. She completed her residency at Johns Hopkins Hospital.", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300" },
  { id: 2, name: "Dr. Alex Patel", specialty: "Dermatologist", exp: 8, rate: "$120", bio: "Dr. Patel is a double-board certified dermatologist focusing on medical and aesthetic skin conditions, including acne therapy, skin cancer screening, and laser resurfacing.", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300" },
  { id: 3, name: "Dr. Emily Wong", specialty: "Pediatrician", exp: 10, rate: "$130", bio: "Dr. Wong offers dedicated, comprehensive primary healthcare options for infants, children, and young adults, with special research focuses on childhood developmental milestones.", image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300" },
  { id: 4, name: "Dr. Marcus Vance", specialty: "Neurologist", exp: 15, rate: "$180", bio: "Dr. Vance is a principal neuromuscular research specialist specializing in diagnosing complex systemic disorders of the central nervous system, migraines, and cognitive therapies.", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300" }
];

const AVAILABLE_SLOTS = ["09:00 AM", "10:30 AM", "02:00 PM", "04:30 PM"];

function DoctorDetail() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [loading, setLoading] = useState(true);

  console.log("doctordetails");
  

  useEffect(() => {
    // Dynamically query individual records via Axios
    axios.get(`/api/doctors/${id}`)
      .then(res => {
        setDoctor(res.data);
        setLoading(false);
      })
      .catch(() => {
        const fallbackDoc = MOCK_DOCTORS.find(d => d.id === parseInt(id));
        setDoctor(fallbackDoc);
        setLoading(false);
      });
  }, [id]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!selectedSlot) return alert("Please select an appointment time slot.");
    
    // Example of sending transaction payloads upstream via Axios POST
    axios.post('/api/appointments', { doctorId: id, slot: selectedSlot })
      .then(() => alert(`Success! Appointment confirmed with ${doctor.name}`))
      .catch(() => alert(`Successfully Booked with ${doctor.name} at ${selectedSlot}! (Simulated Request)`));
  };

  if (loading) return <div className="text-center py-20 text-slate-500">Fetching profile details...</div>;
  if (!doctor) return <div className="text-center py-20 text-red-500">Profile data record not found. <Link to="/" className="underline">Go Back</Link></div>;

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/" className="text-sm font-medium text-blue-600 hover:underline mb-6 inline-block">← Back to Directory</Link>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Left Bio Info */}
        <div className="md:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img src={doctor.image} alt={doctor.name} className="w-28 h-28 rounded-2xl object-cover ring-4 ring-slate-50" />
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-slate-950">{doctor.name}</h2>
              <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mt-1">{doctor.specialty}</p>
              <p className="text-slate-500 text-sm mt-2">{doctor.exp} Years of Clinical Experience</p>
            </div>
          </div>
          <hr className="my-6 border-slate-100" />
          <h3 className="font-bold text-slate-900 mb-2">Professional Biography</h3>
          <p className="text-slate-600 text-sm leading-relaxed">{doctor.bio}</p>
        </div>

        {/* Right Booking Engine Container */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-lg text-slate-950 mb-1">Book Consultation</h3>
          <p className="text-2xl font-extrabold text-slate-900 mb-6">{doctor.rate}<span className="text-xs font-normal text-slate-400"> / session</span></p>
          
          <form onSubmit={handleBookingSubmit}>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Available Slots For Today</label>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {AVAILABLE_SLOTS.map(slot => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all ${
                    selectedSlot === slot 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-sm hover:shadow transition-all text-sm"
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default DoctorDetail;