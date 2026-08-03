"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Cpu,
  ShieldAlert,
  Globe2,
  Radio,
  Sparkles,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

// Vision & Roadmap Chapters focusing on AI, Edge Computing, and Quantum Security
const VISION_CHAPTERS = [
  {
    chapter: "01",
    category: "Autonomous Intelligence",
    title: "The Vision 2030 Roadmap: Decentralized Edge-AI and Self-Healing Networks",
    date: "August 2026",
    tag: "Core Architecture",
    description:
      "Moving beyond traditional cloud dependency. Our next-generation conference units, network routers, and optical peripherals integrate low-latency neural accelerators, enabling real-time local translation, autonomous fault rerouting, and zero-server biometric processing.",
    details: [
      "Edge-based real-time neural speech and video transcription",
      "Autonomous mesh-network self-healing within milliseconds",
      "Decentralized local biometric verification and privacy masking",
    ],
  },
  {
    chapter: "02",
    category: "Post-Quantum Defense",
    title: "Hardening Institutional Infrastructure Against Quantum Decryption",
    date: "July 2026",
    tag: "Cyber Security",
    description:
      "As quantum computing advances, classical encryption standards face unprecedented vulnerability. We are actively engineering post-quantum cryptographic firmware across all enterprise switching hubs, encrypted RF conference systems, and secure perimeter firewalls.",
    details: [
      "Lattice-based post-quantum cryptographic protocol integration",
      "Hardware-level AES-256 and FHSS signal protection",
      "Quantum-resistant secure boot and firmware attestation",
    ],
  },
  {
    chapter: "03",
    category: "Sustainable Hardware Engineering",
    title: "Zero-Footprint Manufacturing and Extreme Environment Resilience",
    date: "June 2026",
    tag: "Sustainability & Durability",
    description:
      "Institutional hardware must withstand both extreme physical environments and strict ecological accountability. Our cleanroom assembly pipelines prioritize recycled aerospace alloys, fanless thermal dissipation, and solar-assisted low-power deployment nodes.",
    details: [
      "IP67/IP68 fanless die-cast aluminum thermal enclosures",
      "Closed-loop recycled material sourcing for structural chassis",
      "Ultra-low power sleep states and solar integration peripherals",
    ],
  },
];

export default function Vision() {
  return (
    <div className='w-full pt-28 pb-32 bg-white text-neutral-900 overflow-hidden selection:bg-indigo-600 selection:text-white'>
      <div className='w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-28'>
        
        {/* HERO HEADER SECTION */}
        <div className='flex flex-col items-center text-center max-w-4xl mx-auto gap-6 pt-10'>
          <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs uppercase tracking-widest text-indigo-600 font-semibold'>
            <Terminal className='w-3.5 h-3.5' />
            <span>Strategic Vision 2030 Blueprint</span>
          </div>
          
          <h1 className='text-4xl md:text-7xl font-light tracking-tight text-neutral-900 leading-[1.1]'>
            Engineering the Next Era of <span className='font-normal text-indigo-600 italic'>Autonomous Systems.</span>
          </h1>
          
          <p className='text-neutral-600 text-base md:text-xl font-light leading-relaxed max-w-2xl'>
            An uncompromised exploration into our long-term research, edge-AI network architecture, and quantum-safe institutional infrastructure.
          </p>
        </div>

        {/* STATS / PILLARS BANNER (TYPOGRAPHY-DRIVEN) */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-neutral-200/80 py-12'>
          <div className='flex flex-col gap-3 p-6 rounded-2xl bg-neutral-50 border border-neutral-200/60 shadow-sm'>
            <span className='text-xs uppercase tracking-widest text-indigo-600 font-mono'>Pillar 01</span>
            <h3 className='text-xl font-medium text-neutral-900'>Zero Cloud Latency</h3>
            <p className='text-sm text-neutral-600 font-light leading-relaxed'>
              Executing complex computational workloads directly on localized neural hardware accelerators.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 rounded-2xl bg-neutral-50 border border-neutral-200/60 shadow-sm'>
            <span className='text-xs uppercase tracking-widest text-indigo-600 font-mono'>Pillar 02</span>
            <h3 className='text-xl font-medium text-neutral-900'>Quantum Immunity</h3>
            <p className='text-sm text-neutral-600 font-light leading-relaxed'>
              Future-proofing governmental and corporate data streams against advanced decryption vectors.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 rounded-2xl bg-neutral-50 border border-neutral-200/60 shadow-sm'>
            <span className='text-xs uppercase tracking-widest text-indigo-600 font-mono'>Pillar 03</span>
            <h3 className='text-xl font-medium text-neutral-900'>Resilient Hardware</h3>
            <p className='text-sm text-neutral-600 font-light leading-relaxed'>
              Deploying military-grade, fanless enclosures built for decades of uninterrupted operation.
            </p>
          </div>
        </div>

        {/* BLOG-STYLE VISION CHAPTERS */}
        <div className='flex flex-col gap-20'>
          <div className='flex flex-col gap-2'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-mono'>Research Documentation</span>
            <h2 className='text-3xl md:text-4xl font-light tracking-tight text-neutral-900'>
              Core Strategic Chapters.
            </h2>
          </div>

          <div className='flex flex-col gap-16'>
            {VISION_CHAPTERS.map((item, index) => (
              <motion.article
                key={item.chapter}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className='grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-neutral-200/80 last:border-none'
              >
                {/* Left Chapter Marker & Tag */}
                <div className='lg:col-span-4 flex flex-col gap-4'>
                  <div className='flex items-center justify-between lg:justify-start gap-4'>
                    <span className='text-5xl md:text-6xl font-extralight font-mono text-neutral-300'>
                      {item.chapter}
                    </span>
                    <span className='text-xs uppercase tracking-widest font-mono px-3 py-1 rounded-full bg-neutral-100 text-indigo-600 border border-neutral-200'>
                      {item.tag}
                    </span>
                  </div>
                  <span className='text-xs text-neutral-400 font-mono uppercase tracking-wider'>
                    Published: {item.date}
                  </span>
                </div>

                {/* Right Content Body */}
                <div className='lg:col-span-8 flex flex-col gap-6'>
                  <span className='text-xs uppercase tracking-widest text-indigo-600 font-medium'>
                    {item.category}
                  </span>
                  
                  <h3 className='text-2xl md:text-3xl font-light tracking-tight text-neutral-900 leading-snug'>
                    {item.title}
                  </h3>

                  <p className='text-neutral-600 text-sm md:text-base font-light leading-relaxed'>
                    {item.description}
                  </p>

                  <div className='bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6 flex flex-col gap-4'>
                    <span className='text-xs font-mono uppercase tracking-widest text-neutral-400'>
                      Key Engineering Targets
                    </span>
                    <ul className='flex flex-col gap-3'>
                      {item.details.map((detail, idx) => (
                        <li key={idx} className='flex items-start gap-3 text-xs md:text-sm text-neutral-700 font-light'>
                          <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0 mt-2' />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* CALL TO ACTION FOOTER BANNER */}
        <div className='relative rounded-3xl bg-neutral-900 text-white p-10 md:p-16 flex flex-col items-center text-center gap-6 overflow-hidden shadow-2xl'>
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]' />
          
          <span className='text-xs uppercase tracking-widest font-mono text-indigo-400 bg-neutral-800 px-4 py-1.5 rounded-full border border-neutral-700'>
            Institutional Collaboration
          </span>

          <h3 className='text-3xl md:text-5xl font-light tracking-tight text-white max-w-2xl'>
            Partner with us in shaping secure digital infrastructure.
          </h3>

          <p className='text-neutral-300 text-sm md:text-base font-light max-w-xl leading-relaxed'>
            We work directly with enterprise bodies, governmental assemblies, and telecommunication leaders to deploy custom hardware architectures.
          </p>

          <a
            href='mailto:contact@innovexasolution.com'
            className='inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg mt-2'
          >
            <span>Initiate Partnership Inquiry</span>
            <ArrowUpRight className='w-4 h-4' />
          </a>
        </div>

      </div>
    </div>
  );
}