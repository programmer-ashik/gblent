// components/OurPartner.jsx
"use client";

import React from "react";
import Image from "next/image";

// Dataset of partners / institutional clients with fixed dimensions for logo uniformity
const PARTNERS = [
  {
    id: "partner-1",
    name: "Bangladesh Coast Guard",
    logo: "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750714/image-removebg-preview_1_qzwjra.png",
  },
  {
    id: "partner-2",
    name: "AWF Bangladesh Army",
    logo: "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750667/image-removebg-preview_f42ly5.png",
  },
  {
    id: "partner-3",
    name: "Prime Minister's Office (PMO)",
    logo: "/partner-pmo.svg",
  },
  {
    id: "partner-4",
    name: "GBL Jute Global (Spain)",
    logo: "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750939/gbl-removebg-preview_klosg5.png",
  },
  {
    id: "partner-5",
    name: "Gblent Tech Foundation",
    logo: "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750985/gblent-tech-foundation_logo_qjwvqf.png",
  },
];

export default function OurPartner({ partners = PARTNERS }) {
  // Duplicate array multiple times to ensure seamless infinite loop scrolling
  const repeatedPartners = [...partners, ...partners, ...partners, ...partners];

  return (
    <section className='w-full py-24 bg-white overflow-hidden border-y border-neutral-100'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-14'>
        {/* Section Title */}
        <div className='flex flex-col items-center text-center gap-2'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200'>
            Trusted By Elite Institutions
          </span>
          <h2 className='text-2xl md:text-3xl font-medium tracking-tight text-neutral-900 pt-2'>
            Our Strategic Partners & Clients.
          </h2>
        </div>

        {/* Infinite Horizontal Marquee Wrapper */}
        <div className='relative w-full overflow-hidden flex items-center py-4'>
          {/* Left/Right Smooth Fade Gradients */}
          <div className='absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none' />
          <div className='absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none' />

          {/* Marquee Track */}
          <div className='flex items-center gap-12 animate-marquee whitespace-nowrap'>
            {repeatedPartners.map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className='group flex items-center gap-4 shrink-0 bg-neutral-50/80 border border-neutral-200/60 rounded-2xl px-6 py-4 hover:border-neutral-400 hover:shadow-md transition-all duration-300 cursor-default'
              >
                {/* Fixed Width & Height Container optimized for transparent PNG visibility */}
                <div className='relative w-24 h-16 flex items-center justify-center p-1'>
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes='96px'
                    className='object-contain drop-shadow-xs group-hover:scale-105 transition-transform duration-300'
                  />
                </div>

                {/* Partner Name Label */}
                <span className='text-sm font-medium tracking-tight text-neutral-800 max-w-[160px] whitespace-normal leading-snug'>
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind Custom Keyframe Animation Injection */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
