"use client";

import { useState, useMemo } from 'react';
import emailjs from '@emailjs/browser';
import Image from 'next/image';


interface MeetingPopupProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

const MeetingPopup: React.FC<MeetingPopupProps> = ({ isOpen, onClose, title = "Schedule a Consultation" }) => {
  const [submitted, setSubmitted] = useState(false);
  const [viewDate, setViewDate] = useState(new Date()); // State for calendar navigation
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    date: '',
    time: ''
  });

  const brandNavy = '#1f3046';
  const brandCream = '#efe9e2';

  // Helper for actual current date
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Calendar logic for navigation
  const viewMonth = viewDate.getMonth();
  const viewYear = viewDate.getFullYear();

  const daysInMonth = useMemo(() => {
    const date = new Date(viewYear, viewMonth, 1);
    const days = [];
    while (date.getMonth() === viewMonth) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  }, [viewMonth, viewYear]);

  const changeMonth = (offset: number) => {
    setViewDate(new Date(viewYear, viewMonth + offset, 1));
  };

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || !formData.time) return;

    emailjs.send(
      'service_c43te7d',
      'template_nyfpo1y',
      formData,
      'Ko6S0dgClcpoe1uY9'
    )
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      setSubmitted(true);
    })
    .catch((error) => {
      console.error('FAILED...', error);
      alert("Something went wrong. Please try again.");
    });

    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setViewDate(new Date());
      setFormData({ name: '', email: '', contact: '', date: '', time: '' });
    }, 400);
  };

  const isDateSelected = (d: Date) => formData.date === d.toDateString();

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-navy/70 backdrop-blur-sm transition-opacity duration-300"
        onClick={handleClose}
      />
      
      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 scale-100 opacity-100 flex flex-col md:flex-row">
        
        {/* Left Side Header (Brand & Context) */}
        <div className="md:w-1/3 bg-brand-navy p-8 md:p-10 flex flex-col justify-between text-white">
          <div>
            <div className="w-12 h-12 flex items-center justify-center rounded mb-8 bg-brand-tan">
              {/* <span className="font-bold text-white text-xl">EE</span> */}
              <Image src="/images/logo.png" alt="Euro Elevation Logo" width={120} height={48} className="w-[90px] md:w-[120px] lg:w-[120px] h-auto" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4">{title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Our engineering consultants provide technical assessments and project feasibility studies for world-class vertical transport systems.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-brand-tan text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-brand-tan animate-pulse"></span>
              {/* <span>Available Specialists: 4</span> */}
            </div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Confirmed in 24h</p>
          </div>
        </div>

        {/* Right Side Form (Action Area) */}
        <div className="flex-1 bg-white p-8 md:p-10">
          <button 
            onClick={handleClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-brand-navy transition-colors z-20"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="fade-in space-y-8">
              {/* Top Row: Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-navy mb-2 opacity-60">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Alexander Pierce"
                    className="w-full px-4 py-3 bg-brand-light border border-gray-100 rounded-lg focus:ring-2 focus:ring-brand-tan focus:outline-none transition-all"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-navy mb-2 opacity-60">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="alexander@company.com"
                    className="w-full px-4 py-3 bg-brand-light border border-gray-100 rounded-lg focus:ring-2 focus:ring-brand-tan focus:outline-none transition-all"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-navy mb-2 opacity-60">Contact Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+44 20 7123 4567"
                    className="w-full px-4 py-3 bg-brand-light border border-gray-100 rounded-lg focus:ring-2 focus:ring-brand-tan focus:outline-none transition-all"
                    value={formData.contact}
                    onChange={e => setFormData({...formData, contact: e.target.value})}
                  />
                </div>
              </div>

              {/* Bottom Section: Integrated Date & Time Pickers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-gray-50">
                {/* Date Picker Component */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-navy mb-4 opacity-60">Select Date</label>
                  <div className="bg-brand-light p-4 rounded-xl border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-[10px] font-bold text-brand-navy uppercase">
                        {viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                       </span>
                       <div className="flex space-x-2">
                          <button type="button" onClick={() => changeMonth(-1)} className="p-1 hover:bg-white rounded-full transition-colors text-brand-navy">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                          </button>
                          <button type="button" onClick={() => changeMonth(1)} className="p-1 hover:bg-white rounded-full transition-colors text-brand-navy">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                          </button>
                       </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                        <div key={i} className="text-[8px] font-bold text-gray-400 mb-1">{d}</div>
                      ))}
                      {daysInMonth.map((date, i) => {
                        const isPast = date < today;
                        const selected = isDateSelected(date);
                        return (
                          <button
                            key={i}
                            type="button"
                            disabled={isPast}
                            onClick={() => setFormData({...formData, date: date.toDateString()})}
                            className={`aspect-square text-[10px] rounded-md transition-all flex items-center justify-center ${
                              isPast ? 'text-gray-200 cursor-not-allowed' : 
                              selected ? 'bg-brand-navy text-white font-bold shadow-md' : 
                              'hover:bg-brand-tan/20 text-brand-navy font-medium'
                            }`}
                          >
                            {date.getDate()}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Time Picker Component */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-navy mb-4 opacity-60">Select Time</label>
                  <div className="grid grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                    {timeSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData({...formData, time: slot})}
                        className={`py-3 text-[10px] font-bold rounded-lg border transition-all ${
                          formData.time === slot 
                            ? 'bg-brand-navy border-brand-navy text-white shadow-lg scale-[1.02]' 
                            : 'bg-brand-light border-gray-100 text-brand-navy hover:border-brand-tan'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <p className="mt-4 text-[9px] text-gray-400 italic">Times are shown in your local timezone.</p>
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-6">
                <button 
                  type="submit"
                  disabled={!formData.date || !formData.time}
                  style={{ backgroundColor: brandNavy, color: brandCream }}
                  className="w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs shadow-xl hover:!bg-[#bca17f] transition-all transform active:scale-[0.98] disabled:opacity-20 disabled:cursor-not-allowed"
                >
                  Schedule Your Session
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-20 fade-in h-full flex flex-col justify-center">
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-serif font-bold text-brand-navy mb-4">Confirmed</h3>
              <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                Thank you, <span className="font-bold text-brand-navy">{formData.name}</span>. We&apos;ve scheduled your consultation for:
              </p>
              <div className="bg-brand-light p-6 rounded-2xl mb-10 text-brand-navy font-bold space-y-2 border border-gray-100">
                <p className="text-brand-tan uppercase text-[10px] tracking-widest mb-2">Reserved Slot</p>
                <p className="text-lg">{formData.date}</p>
                <p className="text-2xl font-serif">{formData.time}</p>
              </div>
              <button 
                onClick={handleClose}
                className="bg-brand-navy text-white px-12 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-brand-tan transition-colors"
              >
                Close Window
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f8f5f2;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #bca17f;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default MeetingPopup;
