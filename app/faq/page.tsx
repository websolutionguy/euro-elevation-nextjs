"use client";

import { useState } from 'react';
import Link from 'next/link';

interface FAQItemProps {
  question: string;
  answer: string;
  brandTan: string;
}

const FAQItem = ({ question, answer, brandTan }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full text-left focus:outline-none cursor-pointer"
      >
        <h4 className="text-lg font-bold text-brand-navy pr-4">{question}</h4>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} style={{ color: brandTan }}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div className={`mt-4 text-gray-600 leading-relaxed overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        {answer}
      </div>
    </div>
  );
};

export default function FAQPage() {
  const brandNavy = '#1f3046';
  const brandTan = '#bca17f';
  const brandCream = '#efe9e2';

  const faqs = [
    {
      question: "How long does a typical lift installation take?",
      answer: "Depending on building height and type, it usually takes 4 to 8 weeks after site readiness."
    },
    {
      question: "What safety features are included?",
      answer: "ARD (Automatic Rescue Device), overload sensors, emergency alarms, and international standard safety gear"
    },
    {
      question: "Do you provide after-sales service?",
      answer: "Yes, 24/7 emergency breakdown support and flexible AMC plans are available."
    },
    {
      question: "Are your lifts energy-efficient?",
      answer: "Yes, we use VVVF drive technology and LED lighting for minimum power consumption."
    }
  ];

  return (
    <div className="fade-in">
       {/* Header */}
       <section className="py-24 text-white text-center" style={{ backgroundColor: brandNavy }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest mb-4 block" style={{ color: brandTan }}>Support Center</span>
          <h1 className="text-5xl font-serif font-bold leading-tight">Safety & Service <br/><span className="italic" style={{ color: brandTan }}>Questions</span></h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-light p-8 rounded-lg mb-12 flex items-start gap-4 border-l-4" style={{ borderColor: brandTan }}>
            <svg className="w-10 h-10 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: brandTan }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="font-bold text-brand-navy mb-2">Notice for Facility Managers</h3>
              <p className="text-sm text-gray-600">Please refer to your service contract for specific response times and dedicated account manager contact details.</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} brandTan={brandTan} />
            ))}
          </div>

          <div className="mt-20 text-center">
            <p className="text-gray-600 mb-6">Didn&apos;t find what you were looking for?</p>
            <Link
              href="/contact"
              style={{ backgroundColor: brandNavy, color: brandCream }}
              className="px-10 py-4 text-white rounded font-bold uppercase tracking-widest hover:!bg-[#bca17f] transition shadow-md inline-block"
            >
              Submit a Specific Inquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
