'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { servicesData } from '../data';

interface Banner {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  img: string;
  cta: string;
}

export default function Home() {

  const navigate = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);

  const brandNavy = '#1f3046';
  const brandTan = '#bca17f';
  const brandCream = '#efe9e2';

  const banners: Banner[] = [
    {
      id: 0,
      title: "Elevator Installation",
      subtitle: "Engineering the Peak",
      desc: "Precision-engineered vertical mobility solutions designed for modern architecture and high-performance buildings.",
      img: "https://images.unsplash.com/photo-1631049780190-31c1f051a2a9?auto=format&fit=crop&q=80&w=1920&h=1080",
      cta: "Explore Installation"
    },
    {
      id: 1,
      title: "Service & Maintenance",
      subtitle: "Uninterrupted Motion",
      desc: "Comprehensive 24/7 support and predictive maintenance programs to ensure your systems remain safe and reliable.",
      img: "https://images.unsplash.com/photo-1758448721149-aa0ce8e1b2c9?auto=format&fit=crop&q=80&w=1920&h=1080",
      cta: "View Service Plans"
    },
    {
      id: 2,
      title: "Lift Modernization",
      subtitle: "Future-Proof Your Assets",
      desc: "Retrofitting excellence into legacy systems with smart IoT technology, energy efficiency, and modern aesthetics.",
      img: "https://images.unsplash.com/photo-1624342057927-64d60f69b94d?auto=format&fit=crop&q=80&w=1920&h=1080",
      cta: "Upgrade Today"
    }
  ];

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="fade-in">
      <section className="relative h-[calc(100dvh-5rem)] min-h-[500px] overflow-hidden group">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0 z-0">
              <Image src={banner.img} alt={banner.title} fill className="w-full h-full object-cover filter brightness-[0.35]" priority={index === 0} />
            </div>
            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 flex items-center">
              <div className={`max-w-2xl transform transition-all duration-700 delay-300 ${index === activeSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <span className="inline-block px-3 py-1 text-brand-navy text-xs font-bold uppercase tracking-widest mb-6" style={{ backgroundColor: brandTan }}>{banner.subtitle}</span>
                <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight text-white">
                  {banner.title.split(' ')[0]} <span className="italic" style={{ color: brandTan }}>{banner.title.split(' ').slice(1).join(' ')}</span>
                </h1>
                <p className="text-base md:text-xl text-gray-300 mb-8 font-light">{banner.desc}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={() => navigate.push('/services')} style={{ backgroundColor: brandNavy, color: brandCream }} className="px-8 py-4 font-bold rounded uppercase tracking-wider hover:!bg-[#bca17f] transition-all">
                    {banner.cta}
                  </button>
                  <button onClick={() => navigate.push('/contact')} className="px-8 py-4 border-2 border-white text-white font-bold rounded uppercase tracking-wider hover:bg-white hover:text-brand-navy transition-all">
                    Get a Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 text-white opacity-0 group-hover:opacity-100 transition-all">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 text-white opacity-0 group-hover:opacity-100 transition-all">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </section>

      <section className="bg-brand-navy py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div><div className="text-4xl font-serif font-bold text-brand-gold">10+</div><p className="text-xs uppercase tracking-widest text-gray-400">Years Experience</p></div>
          <div><div className="text-4xl font-serif font-bold text-brand-gold">10+</div><p className="text-xs uppercase tracking-widest text-gray-400">Lifts Installed</p></div>
          <div><div className="text-4xl font-serif font-bold text-brand-gold">99.8%</div><p className="text-xs uppercase tracking-widest text-gray-400">Safety Rating</p></div>
          <div><div className="text-4xl font-serif font-bold text-brand-gold">24/7</div><p className="text-xs uppercase tracking-widest text-gray-400">Support Response</p></div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div><h2 className="text-brand-navy text-xs font-bold uppercase tracking-widest mb-4">Core Competencies</h2><h3 className="text-2xl md:text-4xl font-serif font-bold">World-Class Lift Solutions</h3></div>
            <button onClick={() => navigate.push('/services')} className="font-bold border-b-2 pb-1 text-xs" style={{ color: brandTan, borderColor: brandTan }}>All Services</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesData.slice(0, 3).map((service, idx) => (
              <div key={idx} onClick={() => navigate.push(`/services/${service.id}`)} className="group cursor-pointer bg-brand-light rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all">
                <div className="h-64 overflow-hidden relative">
                  <Image src={service.img} alt={service.title} fill className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-gray-600 text-sm mb-6">{service.desc}</p>
                  <span className="text-xs font-bold uppercase" style={{ color: brandTan }}>View Details</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 text-center" style={{ backgroundColor: brandTan }}>
        <h2 className="text-brand-navy text-4xl font-serif font-bold mb-8">Ready to Elevate Your Property?</h2>
        <button onClick={() => navigate.push('/contact')} style={{ backgroundColor: brandNavy, color: brandCream }} className="px-10 py-5 font-bold rounded uppercase shadow-xl">Start Your Project</button>
      </section>
    </div>
  );
}
