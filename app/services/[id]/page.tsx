import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicesData } from "@/data";

type ServiceDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { id } = await params;
  const service = servicesData.find((item) => item.id === id);

  if (!service) {
    notFound();
  }

  return (
    <div className="fade-in bg-white">
      <div className="max-w-7xl mx-auto px-4 pt-8">
        <Link href="/services" className="flex items-center text-xs font-bold uppercase text-brand-navy w-fit">
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Services
        </Link>
      </div>

      <section className="py-24 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <span className="font-bold uppercase text-xs mb-4 block text-brand-gold">{service.tagline}</span>
          <h1 className="text-5xl font-serif font-bold mb-8">{service.title}</h1>
          <p className="text-xl text-gray-600 mb-8">{service.detailedDesc || service.desc}</p>
          <Link href="/contact" className="px-10 py-5 font-bold uppercase shadow-xl bg-brand-navy text-brand-cream hover:bg-brand-gold transition-colors inline-block">
            {service.btnText || "Contact Us"}
          </Link>
        </div>
        <div className="relative">
          <Image src={service.img} width={1200} height={800} className="rounded-lg shadow-2xl w-full h-[500px] object-cover" alt={service.title} />
        </div>
      </section>
    </div>
  );
}