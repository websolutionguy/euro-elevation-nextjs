"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { TeamMember } from "@/data";
import MeetingPopup from "@/components/MeetingPopup";

type TeamDetailClientProps = {
  member: TeamMember;
};

export default function TeamDetailClient({ member }: TeamDetailClientProps) {
  const [isMeetingPopupOpen, setIsMeetingPopupOpen] = useState(false);

  return (
    <div className="fade-in bg-white min-h-screen">
      <MeetingPopup isOpen={isMeetingPopupOpen} onClose={() => setIsMeetingPopupOpen(false)} title={`Consult with ${member.name.split(" ").pop()}`} />

      <div className="max-w-7xl mx-auto px-4 pt-10">
        <Link href="/about" className="flex items-center text-xs font-bold uppercase text-brand-navy w-fit">
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Team
        </Link>
      </div>

      <section className="py-24 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <Image src={member.img} width={800} height={1000} className="rounded-lg shadow-2xl w-full aspect-[4/5] object-cover" alt={member.name} />
        </div>
        <div className="lg:col-span-7">
          <span className="font-bold uppercase text-xs mb-4 block text-brand-gold">{member.role}</span>
          <h1 className="text-5xl font-serif font-bold mb-8">{member.name}</h1>
          <p className="text-xl text-gray-700 mb-8 italic">&ldquo;{member.quote}&rdquo;</p>
          <p className="text-gray-600 mb-6">{member.bio}</p>
          <div className="mb-12">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-navy mb-4 opacity-40">Core Expertise</h4>
            <div className="flex flex-wrap gap-2">
              {member.expertise.map((exp) => (
                <span key={exp} className="px-3 py-1 bg-brand-light border border-gray-100 rounded text-[10px] font-bold uppercase text-brand-navy">{exp}</span>
              ))}
            </div>
          </div>
          <button onClick={() => setIsMeetingPopupOpen(true)} className="px-10 py-4 border-2 border-brand-navy font-bold uppercase hover:bg-brand-navy hover:text-white transition-all cursor-pointer">Schedule a Meeting</button>
        </div>
      </section>
    </div>
  );
}
