import React, { useState } from 'react';
import { Calendar, Phone, ArrowUpRight, CheckCircle2, MessageSquare, Mail } from 'lucide-react';

export default function BookingWidget() {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [consultationType, setConsultationType] = useState<'in-person' | 'teleconsultation'>('in-person');
  const [skinConcern, setSkinConcern] = useState('Skin Disease Consultation');
  const [preferredDate, setPreferredDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const concernOptions = [
    'Skin Disease Consultation',
    'Acne & Pimples Therapy',
    'Hair Thinning & PRP Treatment',
    'Nail or Genital Discomfort',
    'Cosmetic Peels & Hydrafacials',
    'Laser Hair/Pigmentation Removal',
    'Vitiligo / Keloid Scar Revision'
  ];

  const handleBookWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName) {
      alert('Please enter your name to prepare the WhatsApp appointment request.');
      return;
    }
    
    const messageText = `Hello Thane Skin Centre, I would like to request an appointment.
Name: ${patientName}
Phone: ${patientPhone || 'Not provided'}
Type: ${consultationType === 'in-person' ? 'In-Person (Ram Maruti Road)' : 'Existing Patient Teleconsultation'}
Concern: ${skinConcern}
Preferred Date: ${preferredDate || 'Earliest Available'}`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/919820602428?text=${encodedMessage}`;
    
    // Open in new window
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setBookingSuccess(true);
  };

  const handleBookEmail = () => {
    if (!patientName) {
      alert('Please enter your name to prepare the Email appointment request.');
      return;
    }

    const emailSubject = consultationType === 'teleconsultation' 
      ? 'Request for teleconsultation' 
      : 'Appointment Request - In-Person Visit';

    const emailBody = `Hello Thane Skin Centre,

I would like to request an appointment. Here are my details:
Name: ${patientName}
Phone: ${patientPhone || 'Not provided'}
Consultation Type: ${consultationType === 'in-person' ? 'In-Clinic (Thane West)' : 'Existing Patient Teleconsultation'}
Specific Concern: ${skinConcern}
Preferred Date: ${preferredDate || 'Earliest available'}`;

    const mailtoUrl = `mailto:support@thaneskincentre.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoUrl;
    setBookingSuccess(true);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-w-lg mx-auto">
      {/* Widget Header */}
      <div className="bg-[#0f4c4c] text-white p-6 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-700/25 rounded-full blur-2xl -mr-10 -mt-10" />
        <span className="text-[10px] font-mono tracking-widest uppercase text-teal-200 bg-teal-800/60 px-2 py-0.5 rounded-md font-semibold">
          Secure Scheduling Assistant
        </span>
        <h3 className="font-serif text-2xl font-bold mt-2 text-white">Book Clinic Slot</h3>
        <p className="text-xs text-teal-100/80 mt-1 font-sans">
          Thane Skin Centre operates strictly <span className="font-bold underline text-white">By Appointment Only</span>. Secure your slot instantly below.
        </p>
      </div>

      {bookingSuccess ? (
        <div className="p-8 text-center bg-[#f0f7f7]">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-full mb-4">
            <CheckCircle2 className="w-6 h-6 text-[#0e7490]" />
          </div>
          <h4 className="font-serif text-xl font-bold text-slate-800">Connection Initiated!</h4>
          <p className="text-sm text-slate-500 mt-2 font-sans max-w-sm mx-auto">
            Your appointment itinerary details have been formatted. Click below to re-open or complete the message if it didn&apos;t trigger.
          </p>
          
          <div className="mt-6 flex flex-col gap-2">
            <button 
              onClick={() => {
                const messageText = `Hello Thane Skin Centre, I would like to request an appointment.\nName: ${patientName}\nConcern: ${skinConcern}`;
                window.open(`https://wa.me/919820602428?text=${encodeURIComponent(messageText)}`, '_blank', 'noopener,noreferrer');
              }}
              className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" /> Message on WhatsApp
            </button>
            <button 
              onClick={() => setBookingSuccess(false)}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600 underline"
            >
              Modify booking details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleBookWhatsApp} className="p-6 space-y-4">
          
          {/* Consultation Class */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Appointment Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConsultationType('in-person')}
                className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                  consultationType === 'in-person'
                    ? 'border-[#0e7490] bg-[#0e7490]/5 text-[#0e7490] font-bold'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                In-Clinic Visit
              </button>
              <button
                type="button"
                onClick={() => setConsultationType('teleconsultation')}
                className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                  consultationType === 'teleconsultation'
                    ? 'border-[#0e7490] bg-[#0e7490]/5 text-[#0e7490] font-bold'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                Teleconsultation (Existing)
              </button>
            </div>
          </div>

          {/* Name Field */}
          <div>
            <label htmlFor="patient-name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Your Full Name <span className="text-[#e0533c]">*</span>
            </label>
            <input
              id="patient-name"
              type="text"
              required
              placeholder="Enter your name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-cyan-700 focus:bg-white rounded-xl outline-none transition-all text-slate-800"
            />
          </div>

          {/* Phone Field */}
          <div>
            <label htmlFor="patient-phone" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Contact Number
            </label>
            <input
              id="patient-phone"
              type="tel"
              placeholder="e.g., +91 98206 02428"
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-cyan-700 focus:bg-white rounded-xl outline-none transition-all text-slate-800"
            />
          </div>

          {/* Concern Options */}
          <div>
            <label htmlFor="skin-concern" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Specific Care Concern
            </label>
            <select
              id="skin-concern"
              value={skinConcern}
              onChange={(e) => setSkinConcern(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 focus:border-cyan-700 focus:bg-white rounded-xl outline-none transition-all text-slate-800 cursor-pointer"
            >
              {concernOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Date Picker */}
          <div>
            <label htmlFor="preferred-date" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Preferred Consultation Date
            </label>
            <input
              id="preferred-date"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-cyan-700 focus:bg-white rounded-xl outline-none transition-all text-slate-800"
            />
          </div>

          {/* Booking Channels */}
          <div className="pt-2 space-y-2">
            <button
              type="submit"
              className="w-full py-3 bg-[#e0533c] hover:bg-[#c8432c] text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-[#e0533c]/10 hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-[#e0533c]"
            >
              <MessageSquare className="w-4 h-4" /> Book Slot via WhatsApp Chat
            </button>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleBookEmail}
                className="py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500" /> Book via Email
              </button>
              <a
                href="tel:9820602428"
                className="py-2.5 bg-slate-50 hover:bg-[#0e7490]/10 hover:border-[#0e7490] border border-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 text-center"
              >
                <Phone className="w-3.5 h-3.5 text-slate-500" /> Call Direct Line
              </a>
            </div>
          </div>

          {/* Quality Disclaimer */}
          <p className="text-[10px] text-center text-slate-400 mt-2 font-sans">
            By clicking WhatsApp or Email, our clinical coordinator will contact you directly to confirm. Appointment duration is approx 15–20 minutes.
          </p>
        </form>
      )}
    </div>
  );
}
