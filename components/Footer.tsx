import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Image
                src="/images/logo.png"
                alt="Euro Elevation Logo"
                width={120}
                height={48}
                style={{ width: "auto", height: "auto" }}
                priority
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Euro Elevation is a foundation of integrity, technical expertise, and customer trust. For more than 10 years, we have been serving...
            </p>
          </div>

          <div>
            <h3 className="text-brand-gold font-bold uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition">Our Services</Link></li>
              <li><Link href="/faq" className="hover:text-white transition">Safety FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-gold font-bold uppercase tracking-wider mb-6">Vertical Solutions</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Residential Elevators</li>
              <li>Commercial Lifts</li>
              <li>Service & Maintenance</li>
              <li>Lift Modernization</li>
              <li>Cargo & Freight Lifts</li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-gold font-bold uppercase tracking-wider mb-6">Reach Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <svg className="h-5 w-5 mr-3 text-brand-gold mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                R#31, H#455 (3rd Floor),<br />Mohakhali DOHS, Mohakhali, Dhaka-1212
              </li>
              <li className="flex items-center">
                <svg className="h-5 w-5 mr-3 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +880 1715 107466
              </li>
              <li className="flex items-center">
                <svg className="h-5 w-5 mr-3 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +88 01576 440619
              </li>
              <li className="flex items-center">
                <svg className="h-5 w-5 mr-3 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +8801711 999444
              </li>
              <li className="flex items-center">
                <svg className="h-5 w-5 mr-3 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                euroelevationpower@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs">© 2026 Euro Elevation & Power Co. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-brand-gold transition text-xs">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-brand-gold transition text-xs">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-brand-gold transition text-xs">Sustainability</a>
          </div>
        </div>
      </div>
    </footer>
  );
}