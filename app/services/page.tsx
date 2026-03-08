import Image from "next/image";
import Link from "next/link";
import { servicesData } from "@/data";

export default function ServicesPage() {
  return (
    <div className="fade-in">
      <section className="py-24 text-white bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-xs font-bold uppercase mb-4 block text-brand-gold">Our Expertise</span>
          <h1 className="text-5xl font-serif font-bold">
            Elevating Standards Across <br />
            <span className="italic text-brand-gold">Every Sector</span>
          </h1>
        </div>
      </section>

      <section className="py-24 space-y-24 bg-white">
        {servicesData.map((service, index) => (
          <div key={service.id} className="max-w-7xl mx-auto px-4">
            <div className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-16 items-center`}>
              <div className="w-full md:w-1/2">
                <Image src={service.img} width={1000} height={700} className="rounded-lg shadow-xl w-full h-[400px] object-cover" alt={service.title} />
              </div>
              <div className="w-full md:w-1/2">
                <span className="font-bold uppercase text-xs mb-2 block text-brand-gold">{service.tagline}</span>
                <h3 className="text-4xl font-serif font-bold mb-6">{service.title}</h3>
                <p className="text-gray-600 mb-8">{service.desc}</p>
                <Link href={`/services/${service.id}`} className="px-8 py-3 rounded uppercase font-bold text-sm bg-brand-navy text-brand-cream hover:bg-brand-gold transition-colors">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}