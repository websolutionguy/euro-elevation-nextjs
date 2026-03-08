"use client";

import Image from 'next/image';
import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactPage() {
  const brandNavy = '#1f3046';
  const brandTan = '#bca17f';
  const brandCream = '#efe9e2';

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call

    console.log('Form submitted:', formState);

    emailjs
    .send(
      'service_c43te7d',
      'template_4om2s4a',
      formState,
      'Ko6S0dgClcpoe1uY9'
    )
    .then(
      (response) => {
        console.log('SUCCESS!', response.status, response.text);
        setSubmitted(true);
        setFormState({
          name: '',
          email: '',
          phone: '',
          subject: 'General Inquiry',
          message: ''
        });
      },
      (error) => {
        console.log('FAILED...', error);
        alert('Something went wrong. Please try again.');
      }
    );

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="fade-in">
       <section className="py-24 text-white" style={{ backgroundColor: brandNavy }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest mb-4 block" style={{ color: brandTan }}>Connect with us</span>
          <h1 className="text-5xl font-serif font-bold leading-tight">Start Your <span className="italic" style={{ color: brandTan }}>Project</span></h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Details */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h3 className="font-bold uppercase tracking-widest text-xs mb-6" style={{ color: brandTan }}>Euro Elevation & Power Co.</h3>
                <p className="text-xl text-brand-navy font-serif font-bold mb-4">Corporate Office: </p>
                <p className="text-gray-600 leading-relaxed">
                  R#31, H#455 (3rd Floor),<br />
                  Mohakhali DOHS, Mohakhali, Dhaka-1212
                </p>
              </div>

              <div>
                <h3 className="font-bold uppercase tracking-widest text-xs mb-6" style={{ color: brandTan }}>Direct Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center mr-4" style={{ color: brandTan }}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <span className="text-brand-navy font-bold">+880 1715 107466</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center mr-4" style={{ color: brandTan }}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <span className="text-brand-navy font-bold">+88 01576 440619</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center mr-4" style={{ color: brandTan }}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <span className="text-brand-navy font-bold">+8801711 999444</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xl text-brand-navy font-serif font-bold mb-4">Overseas Office:</p>
                <p className="text-gray-600 leading-relaxed">
                  14D Brick Court,Jetty Walk, <br />
                  RM17 6PL Grays (Essex), UK
                </p>
              </div>

              <div>
                <h3 className="font-bold uppercase tracking-widest text-xs mb-6" style={{ color: brandTan }}>Direct Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center mr-4" style={{ color: brandTan }}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <span className="text-brand-navy font-bold">+44 7365 860 381</span>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center mr-4" style={{ color: brandTan }}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-brand-navy font-bold">euroelevationpower@gmail.com</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <h3 className="font-bold uppercase tracking-widest text-xs mb-6" style={{ color: brandTan }}>Global Presence</h3>
                <div className="flex gap-4">
                  <span className="px-3 py-1 bg-brand-navy text-white text-[10px] font-bold rounded uppercase">Bangladesh</span>
                  <span className="px-3 py-1 bg-brand-navy text-white text-[10px] font-bold rounded uppercase">United Kingdom</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-brand-light p-10 rounded-lg shadow-sm border border-gray-100">
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-brand-navy mb-4">Inquiry Received</h2>
                    <p className="text-gray-600">Thank you for reaching out. One of our senior engineering consultants will contact you within 24 business hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">

                    <h3 className="font-bold uppercase tracking-widest text-xs mb-6" style={{ color: brandTan }}>Get in Touch</h3>

                    <p className="text-gray-600">We are here to help you with your vertical transportation needs. Whether you have a question about our products or need a quote for a project, our team is ready to assist you.</p>

                    <hr />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold uppercase text-brand-navy tracking-widest mb-2">Full Name</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:ring-2 focus:ring-brand-gold focus:outline-none transition"
                          placeholder="John Doe"
                          value={formState.name}
                          onChange={(e) => setFormState({...formState, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-brand-navy tracking-widest mb-2">Email Address</label>
                        <input 
                          type="email" 
                          required
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:ring-2 focus:ring-brand-gold focus:outline-none transition"
                          placeholder="john@company.com"
                          value={formState.email}
                          onChange={(e) => setFormState({...formState, email: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold uppercase text-brand-navy tracking-widest mb-2">Phone Number</label>
                        <input 
                          type="tel" 
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:ring-2 focus:ring-brand-gold focus:outline-none transition"
                          placeholder="+44 123 456 7890"
                          value={formState.phone}
                          onChange={(e) => setFormState({...formState, phone: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-brand-navy tracking-widest mb-2">Interest</label>
                        <select 
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:ring-2 focus:ring-brand-gold focus:outline-none transition appearance-none"
                          value={formState.subject}
                          onChange={(e) => setFormState({...formState, subject: e.target.value})}
                        >
                          <option>General Inquiry</option>
                          <option>New Installation</option>
                          <option>Service & Maintenance</option>
                          <option>Modernization</option>
                          <option>Commercial Partnerships</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-brand-navy tracking-widest mb-2">Your Message</label>
                      <textarea 
                        rows={6}
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:ring-2 focus:ring-brand-gold focus:outline-none transition"
                        placeholder="Tell us about your project requirements..."
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      style={{ backgroundColor: brandNavy, color: brandCream }}
                      className="w-full py-4 font-bold uppercase tracking-widest rounded hover:!bg-[#bca17f] transition-all shadow-md active:scale-[0.98]"
                    >
                      Send Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 w-full relative hidden">
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center overflow-hidden">
          <Image
            src="https://picsum.photos/seed/map-location/1600/600"
            alt="Office Location"
            fill
            className="w-full h-full object-cover opacity-50 grayscale"
          />
          <div className="absolute bg-white px-6 py-4 rounded-lg shadow-xl border-t-4" style={{ borderColor: brandTan }}>
            <p className="font-bold text-brand-navy">Euro Elevation Headquarters</p>
            <p className="text-xs text-gray-500">Visit us by appointment</p>
          </div>
        </div>
      </section>
    </div>
  );
}
