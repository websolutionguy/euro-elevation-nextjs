"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActivePath = useMemo(
    () => (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path)),
    [pathname]
  );

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 shadow-md transition-colors duration-300 bg-brand-cream">
        <div className="max-w-7xl mx-auto py-0 sm:py-3 md:py-3 lg:py-3 sm:px-4">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center cursor-pointer flex-shrink-0">
            <Image
                src="/images/logo.png"
                alt="Euro Elevation Logo"
                width={120}
                height={48}
                style={{ width: "auto", height: "auto" }}
                priority
            />
            </Link>

            <nav className="hidden md:flex flex-1 justify-center space-x-8 px-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`text-sm font-semibold uppercase tracking-wider transition-all duration-200 hover:opacity-70 whitespace-nowrap border-b-2 py-1 ${
                    isActivePath(item.path) ? "text-brand-navy border-brand-gold" : "text-brand-navy border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center space-x-4 flex-shrink-0">
              <Link
                href="/contact"
                className="hidden md:block px-6 py-3 font-bold text-xs uppercase tracking-widest rounded shadow-sm bg-brand-navy text-brand-cream hover:bg-brand-gold transition-all duration-300 active:scale-95"
              >
                Get a Quote
              </Link>

              <div className="md:hidden flex items-center">
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="focus:outline-none p-2 text-brand-navy"
                  aria-label="Open Menu"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[100] transition-opacity duration-300 ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        <div
          className="absolute inset-y-0 left-0 w-[80%] max-w-sm shadow-2xl transform transition-transform duration-300 ease-out flex flex-col bg-brand-cream"
          style={{ transform: isMenuOpen ? "translateX(0)" : "translateX(-100%)" }}
        >
          <div className="flex justify-between items-center p-6 border-b border-black/5">
            <Image src="/images/logo.png" alt="Euro Elevation Logo" width={100} height={40} className="w-[80px] h-auto" />
            <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-black/5 rounded-full transition-colors text-brand-navy" aria-label="Close Menu">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-grow py-6 px-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const active = isActivePath(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-4 py-4 rounded-lg text-lg font-semibold transition-all duration-200 text-brand-navy ${active ? "bg-black/5" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    {item.label}
                    <div className={`w-1.5 h-1.5 rounded-full transition-opacity ${active ? "opacity-100" : "opacity-0"} bg-brand-gold`} />
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="p-6 border-t border-black/5">
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="w-full py-4 px-10 font-bold uppercase tracking-widest text-sm rounded-lg shadow-md transition-all inline-block text-center bg-brand-navy text-brand-cream hover:bg-brand-gold"
            >
              Get a Quote
            </Link>
            <p className="mt-6 text-center text-[10px] uppercase tracking-tighter opacity-40 text-brand-navy">© 2026 Euro Elevation & Power Co.</p>
          </div>
        </div>
      </div>
    </>
  );
}