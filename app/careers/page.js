"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Mail,
  CheckCircle,
  ArrowUpRight,
  Shield,
  Cpu,
  Globe,
  Terminal,
  Layers,
  Sparkles,
} from "lucide-react";

// Career Openings & Roles Dataset
const CAREER_OPENINGS = [
  {
    id: "role-01",
    title: "Senior Network Infrastructure Engineer",
    department: "Core Networking Division",
    location: "Global / Hybrid",
    type: "Full-Time",
    experience: "3+ Years Required",
    description:
      "Design, harden, and scale high-throughput enterprise switching hubs, secure fiber distribution nodes, and low-latency encrypted routing architectures for institutional deployments.",
    requirements: [
      "B.Sc. in Computer Science & Engineering (CSE) or equivalent",
      "3+ years of hands-on enterprise networking and routing protocol experience",
      "Expertise in secure VPN tunnels, firewalls, and industrial switching",
      "Deep understanding of zero-packet-loss hardware standards",
    ],
  },
  {
    id: "role-02",
    title: "Full-Stack Web Development Lead",
    department: "SaaS & Cloud Platforms",
    location: "Global / Hybrid",
    type: "Full-Time",
    experience: "3+ Years Required",
    description:
      "Architect and scale multi-tenant SaaS platforms, real-time institutional dashboards, and high-performance cloud applications with robust backend synchronization.",
    requirements: [
      "B.Sc. in Computer Science & Engineering (CSE) or equivalent",
      "3+ years of modern web development experience (Next.js, React, Node.js)",
      "Proven mastery in database architecture, API optimization, and state management",
      "Experience with cloud infrastructure (AWS/GCP) and containerization",
    ],
  },
  {
    id: "role-03",
    title: "Cybersecurity & Post-Quantum Protocol Specialist",
    department: "Security & Cryptography",
    location: "Global / Hybrid",
    type: "Full-Time",
    experience: "3+ Years Required",
    description:
      "Fortify our hardware firmware, video conferencing endpoints, and cloud applications against advanced decryption vectors and emerging quantum threats.",
    requirements: [
      "B.Sc. in Computer Science & Engineering (CSE) or equivalent",
      "3+ years of dedicated cybersecurity, penetration testing, or crypto engineering",
      "Expertise in end-to-end encryption, secure boot, and threat mitigation",
      "Familiarity with post-quantum cryptography frameworks is a strong plus",
    ],
  },
  {
    id: "role-04",
    title: "Web3 & Decentralized Systems Architect",
    department: "Advanced Systems R&D",
    location: "Global / Hybrid",
    type: "Full-Time",
    experience: "3+ Years Required",
    description:
      "Pioneer our Vision 2030 decentralized edge computing initiatives, zero-server verification protocols, and cryptographic ledger integrations.",
    requirements: [
      "B.Sc. in Computer Science & Engineering (CSE) or equivalent",
      "3+ years building decentralized applications, smart contracts, or distributed ledgers",
      "Strong grasp of cryptographic primitives, consensus mechanisms, and edge computing",
      "Passion for building trustless, autonomous system architectures",
    ],
  },
];

export default function Career() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("nahid@gblent.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <div className='w-full pt-28 pb-32 bg-white text-neutral-900 overflow-hidden selection:bg-indigo-600 selection:text-white'>
      <div className='w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-28'>
        {/* HERO HEADER SECTION */}
        <div className='flex flex-col items-center text-center max-w-4xl mx-auto gap-6 pt-10'>
          <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs uppercase tracking-widest text-indigo-600 font-semibold'>
            <Briefcase className='w-3.5 h-3.5' />
            <span>GBLent Careers & Engineering Division</span>
          </div>

          <h1 className='text-4xl md:text-7xl font-light tracking-tight text-neutral-900 leading-[1.1]'>
            Shape the Future of{" "}
            <span className='font-normal text-indigo-600 italic'>
              Autonomous Systems.
            </span>
          </h1>

          <p className='text-neutral-600 text-base md:text-xl font-light leading-relaxed max-w-2xl'>
            We are building uncompromised institutional technology. If you
            possess deep expertise and an unyielding drive for breakthrough
            engineering, your place is here.
          </p>
        </div>

        {/* VISION & AMBITION MANIFESTO BANNER */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-neutral-50 border border-neutral-200/80 rounded-3xl p-8 md:p-14 shadow-sm'>
          <div className='lg:col-span-6 flex flex-col gap-6'>
            <div className='inline-flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-indigo-600'>
              <Sparkles className='w-4 h-4' />
              <span>Our Vision 2030 Ambition</span>
            </div>

            <h2 className='text-3xl md:text-4xl font-light tracking-tight text-neutral-900 leading-snug'>
              Engineering Beyond Conventional Limits.
            </h2>

            <p className='text-neutral-600 text-sm md:text-base font-light leading-relaxed'>
              {`At GBLent, our roadmap for the next decade is absolute:
              decentralized edge-AI intelligence, quantum-immune institutional
              security, and high-performance cloud and hardware ecosystems. We
              don't just follow industry standards—we redefine them through
              rigorous engineering logic and uncompromised craftsmanship.`}
            </p>

            <div className='flex flex-wrap gap-3 pt-2'>
              <span className='px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs font-mono text-neutral-700'>
                B.Sc. in CSE Required
              </span>
              <span className='px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs font-mono text-neutral-700'>
                3+ Years Experience
              </span>
              <span className='px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs font-mono text-neutral-700'>
                Elite Engineering Culture
              </span>
            </div>
          </div>

          <div className='lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div className='bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-xs flex flex-col gap-3'>
              <Shield className='w-6 h-6 text-indigo-600' />
              <h3 className='font-medium text-neutral-900'>
                Cybersecurity & Web3
              </h3>
              <p className='text-xs text-neutral-600 font-light leading-relaxed'>
                Building trustless protocols and quantum-resistant cryptographic
                defenses.
              </p>
            </div>

            <div className='bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-xs flex flex-col gap-3'>
              <Cpu className='w-6 h-6 text-indigo-600' />
              <h3 className='font-medium text-neutral-900'>
                Network & Web Core
              </h3>
              <p className='text-xs text-neutral-600 font-light leading-relaxed'>
                Scaling resilient switching infrastructure and high-concurrency
                SaaS applications.
              </p>
            </div>
          </div>
        </div>

        {/* OPEN ROLES LISTING */}
        <div className='flex flex-col gap-12'>
          <div className='flex flex-col gap-2'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-mono'>
              Current Openings
            </span>
            <h2 className='text-3xl md:text-4xl font-light tracking-tight text-neutral-900'>
              Explore Available Roles.
            </h2>
          </div>

          <div className='grid grid-cols-1 gap-6'>
            {CAREER_OPENINGS.map((role, index) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className='bg-white border border-neutral-200/80 rounded-3xl p-8 md:p-10 flex flex-col gap-6 shadow-sm hover:border-indigo-600/40 transition-all'
              >
                <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
                  <div className='flex flex-col gap-2'>
                    <div className='flex items-center gap-3'>
                      <span className='text-xs uppercase tracking-widest font-mono px-3.5 py-1 rounded-full bg-neutral-100 text-indigo-600 font-semibold'>
                        {role.department}
                      </span>
                      <span className='text-xs text-neutral-500 font-mono'>
                        {role.experience}
                      </span>
                    </div>
                    <h3 className='text-2xl md:text-3xl font-light tracking-tight text-neutral-900'>
                      {role.title}
                    </h3>
                  </div>

                  <div className='flex items-center gap-3'>
                    <span className='px-4 py-2 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs font-mono text-neutral-600'>
                      {role.type}
                    </span>
                    <span className='px-4 py-2 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs font-mono text-neutral-600'>
                      {role.location}
                    </span>
                  </div>
                </div>

                <p className='text-neutral-600 text-sm md:text-base font-light leading-relaxed max-w-3xl'>
                  {role.description}
                </p>

                <div className='flex flex-col gap-3 pt-2 border-t border-neutral-200/60'>
                  <span className='text-xs uppercase tracking-widest font-mono text-neutral-400'>
                    Key Criteria & Expertise Needed:
                  </span>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                    {role.requirements.map((req, idx) => (
                      <div
                        key={idx}
                        className='flex items-start gap-3 text-xs md:text-sm font-light text-neutral-800'
                      >
                        <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0 mt-2' />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* HOW TO APPLY (EMAIL CV) SECTION */}
        <div className='relative rounded-3xl bg-neutral-900 text-white p-10 md:p-16 flex flex-col items-center text-center gap-8 shadow-2xl overflow-hidden'>
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_70%)]' />

          <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-800 border border-neutral-700 text-xs uppercase tracking-widest text-indigo-400 font-semibold z-10'>
            <Mail className='w-3.5 h-3.5' />
            <span>Direct Application Route</span>
          </div>

          <h3 className='text-3xl md:text-5xl font-light tracking-tight text-white max-w-2xl z-10'>
            Ready to build the future with us? Send your CV.
          </h3>

          <p className='text-neutral-300 text-sm md:text-base font-light max-w-xl leading-relaxed z-10'>
            We review every candidate personally. If you have a B.Sc. in CSE, 3+
            years of specialized experience in network engineering, web
            development, cybersecurity, or Web3, forward your CV directly to our
            leadership team.
          </p>

          <div className='flex flex-col sm:flex-row items-center gap-4 z-10 pt-2'>
            <a
              href='mailto:nahid@gblent.com'
              className='inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg'
            >
              <span>Email CV to nahid@gblent.com</span>
              <ArrowUpRight className='w-4 h-4' />
            </a>

            <button
              onClick={handleCopyEmail}
              className='inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-neutral-800 hover:bg-neutral-700 text-white font-medium text-sm border border-neutral-700 transition-all'
            >
              {copiedEmail ? (
                <>
                  <CheckCircle className='w-4 h-4 text-emerald-400' />
                  <span>Email Copied!</span>
                </>
              ) : (
                <span>Copy Email Address</span>
              )}
            </button>
          </div>

          <span className='text-xs text-neutral-400 font-mono z-10 pt-2'>
            Please attach your resume, GitHub/portfolio links, and a brief note
            on your technical expertise.
          </span>
        </div>
      </div>
    </div>
  );
}
