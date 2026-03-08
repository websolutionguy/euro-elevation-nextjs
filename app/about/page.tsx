import Image from "next/image";
import Link from "next/link";
import { teamData } from "@/data";

export default function AboutPage() {
  return (
    <div className="fade-in">
      <section className="bg-brand-navy py-24 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-4 block">Our Story</span>
          <h1 className="text-5xl font-serif font-bold leading-tight">
            Decades of Engineering <br />
            <span className="italic text-brand-gold">Excellence</span>
          </h1>
        </div>
      </section>

      <section className="py-10 bg-white pt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1">
          <div className="space-y-3 text-gray-600 leading-relaxed">
            <p className="text-xl text-brand-navy font-semibold">Who We Are</p>
            <p>Euro Elevation is a foundation of integrity, technical expertise, and customer trust. For more than 10 years, we have been serving the lift and elevator industry in Bangladesh with a strong commitment to safety, quality engineering, and customer satisfaction. We specialize in providing reliable vertical transportation solutions that cater to residential, commercial, and industrial sectors.</p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white pb-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1">
          <div className="space-y-3 text-gray-600 leading-relaxed">
            <p className="text-xl text-brand-navy font-semibold">Our Journey</p>
            <p>With over a decade of industry experience, our journey is defined by our dedication to ethical business practices and long-term value. From our humble beginnings to becoming a trusted name in the industry, we have consistently focused on delivering high-quality products that ensure the safety of every passenger.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-4 space-y-3 text-gray-600 leading-relaxed">
            <p className="text-xl text-brand-navy font-semibold">What We Do</p>
            <p>We don&apos;t just sell elevators; we provide end-to-end solutions including:</p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Expert Consultation and Design</li>
              <li>Precision Installation</li>
              <li>Comprehensive Maintenance (AMC)</li>
              <li>Modernization of existing lift systems</li>
            </ul>
          </div>

          <div className="md:col-span-8 space-y-3 text-gray-600 leading-relaxed">
            <p className="text-xl text-brand-navy font-semibold">Our Core Values</p>
            <p>We are guided by a set of core values that define our approach to<br /> business and customer service:</p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Safety First: Our top priority is the security and peace of mind of our users.</li>
              <li>Integrity: We believe in transparency and honest commitments in every deal.</li>
              <li>Innovation: Bringing the latest global technologies, like VVVF drives and ARD systems.</li>
              <li>Sustainability: Focused on energy efficiency and supporting the industrial growth of Bangladesh.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white pt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1">
          <div className="space-y-3 text-gray-600 leading-relaxed">
            <p className="text-xl text-brand-navy font-semibold">Our Leadership</p>
            <p>Our company is led by a team of visionary professionals who combine local expertise with global standards:</p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Abu Sufian (Chairman): Bringing international innovation and integrity from the UK.</li>
              <li>Shoaibur Rahman (Managing Director): A industry veteran with 10+ years of experience focused on quality service and local manufacturing.</li>
              <li>Shah Mubid Khansur (CEO): An entrepreneurial leader dedicated to operational excellence and employment creation.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white pb-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1">
          <div className="space-y-3 text-gray-600 leading-relaxed">
            <p className="text-xl text-brand-navy font-semibold">Our Future Goal</p>
            <p>Our ultimate vision is to establish a world-class lift manufacturing facility in Bangladesh. By producing international-standard lifts locally, we aim to reduce import dependency, support national infrastructure, and create meaningful jobs for our community.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-serif font-bold mb-16">The Engineering Minds</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {teamData.map((member) => (
              <Link key={member.id} href={`/about/${member.slug}`} className="group cursor-pointer block">
                <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-lg mb-8 grayscale group-hover:grayscale-0 transition-all">
                  <Image src={member.img} width={800} height={1000} className="w-full h-full object-cover" alt={member.name} />
                </div>
                <h4 className="text-2xl font-serif font-bold text-brand-navy mb-2">{member.name}</h4>
                <p className="text-brand-gold font-bold uppercase text-xs">{member.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}