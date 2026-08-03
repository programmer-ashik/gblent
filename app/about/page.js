// app/about/page.jsx (or components/AboutPage.jsx)
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Cpu, Globe, ShieldCheck, Target, Users, ArrowUpRight } from "lucide-react";

const COMPLETED_PROJECTS = [
  {
    title: "High-Security Perimeter Surveillance Network",
    client: "Bangladesh Defense Infrastructure",
    description: "Successfully deployed enterprise-grade radar and thermal optics surveillance nodes across sensitive border zones with zero downtime recorded since deployment.",
    category: "Defense Hardware"
  },
  {
    title: "European Trade Supply Infrastructure",
    client: "GBL Jute Global (Spain & Gulf)",
    description: "Streamlined large-scale maritime export logistics connecting Bangladeshi agricultural jute producers directly with European distribution networks.",
    category: "Global Trade"
  },
  {
    title: "Autonomous Aerial Mapping Deployment",
    client: "National Cartography Division",
    description: "Executed high-precision topographical drone mapping over 5,000 square kilometers for municipal and agricultural planning developments.",
    category: "Autonomous Systems"
  },
];

const WORKING_STEPS = [
  {
    step: "01",
    title: "Requirement Analysis & Strategic Alignment",
    desc: "We collaborate closely with institutional stakeholders to precisely define technical requirements, compliance standards, and operational parameters."
  },
  {
    step: "02",
    title: "Engineering & Procurement",
    desc: "Leveraging our global supply chain network across Asia, Europe, and the Gulf, we source and test ultra-reliable hardware and software frameworks."
  },
  {
    step: "03",
    title: "Deployment & Integration",
    desc: "Our expert engineering teams execute seamless field installation, system calibration, and secure network integration under strict military-grade protocols."
  },
  {
    step: "04",
    title: "Long-Term Technical Support",
    desc: "We provide dedicated maintenance, continuous software architecture updates, and rapid-response field assistance to ensure mission-critical uptime."
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-white text-neutral-900 pt-32 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-28">
        
        {/* Page Header / Vision Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-6">
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200">
            Corporate Profile
          </span>
          <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight">
            Engineering Excellence & Global Trade Leadership.
          </h1>
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed">
            GBLent & GBL Jute stand at the intersection of advanced technological systems, secure institutional hardware procurement, and international sustainable trade. We bridge local operational capabilities with world-class standards.
          </p>
        </div>

        {/* Short Vision Statement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-neutral-950 text-white rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 shadow-xl"
        >
          <div className="flex flex-col gap-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 font-semibold">
              <Target className="w-4 h-4 text-white" />
              <span>Our Core Vision</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-medium tracking-tight text-white leading-snug">
              To empower government institutions and global enterprises with sovereign technological infrastructure and sustainable supply chains.
            </h2>
          </div>
          <div className="flex flex-col gap-3 shrink-0 border-t md:border-t-0 md:border-l border-neutral-800 pt-6 md:pt-0 md:pl-10">
            <span className="text-3xl md:text-5xl font-semibold text-white tracking-tight">100%</span>
            <span className="text-xs text-neutral-400 uppercase tracking-wider font-medium">Commitment to Mission Uptime</span>
          </div>
        </motion.div>

        {/* How We Build Technical Capacity */}
        <div className="flex flex-col gap-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Technical Empowerment</span>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-neutral-900">
                How We Build Technical Capability.
              </h2>
            </div>
            <p className="text-neutral-500 text-sm md:text-base max-w-md leading-relaxed">
              We do not just supply hardware; we construct robust technical ecosystems through rigorous knowledge transfer, youth robotics programs, and institutional training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-8 flex flex-col gap-4">
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900">Advanced Hardware Architecture</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Deploying state-of-the-art medical systems, digital command display boards, and secure network infrastructure engineered for extreme operational environments.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-8 flex flex-col gap-4">
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900">Next-Gen Youth Robotics</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Investing in future technical leadership by building specialized interactive robotics academies and foundational engineering curriculums for young minds.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-8 flex flex-col gap-4">
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900">Rigorous Quality Protocols</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Every solution undergoes multi-tier validation, complying with international trade standards and high-security state operational mandates.
              </p>
            </div>
          </div>
        </div>

        {/* How We Work (Step by Step) */}
        <div className="flex flex-col gap-14 pt-10 border-t border-neutral-200">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-3">
            <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Methodology</span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-neutral-900">
              How We Work.
            </h2>
            <p className="text-neutral-500 text-sm md:text-base">
              A disciplined, transparent four-stage operational workflow ensuring flawless execution on every project.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKING_STEPS.map((item, idx) => (
              <div key={idx} className="flex flex-col justify-between bg-white border border-neutral-200 rounded-2xl p-8 shadow-xs hover:border-neutral-400 transition-colors">
                <div className="flex flex-col gap-4">
                  <span className="text-3xl font-semibold text-neutral-300 tracking-tight">{item.step}</span>
                  <h3 className="text-base font-medium text-neutral-900">{item.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Projects Section */}
        <div className="flex flex-col gap-14 pt-10 border-t border-neutral-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Track Record</span>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-neutral-900">
                Completed Projects.
              </h2>
            </div>
            <p className="text-neutral-500 text-sm md:text-base max-w-md leading-relaxed">
              A portfolio of successfully delivered defense hardware, municipal surveillance, and international trade supply operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COMPLETED_PROJECTS.map((proj, idx) => (
              <div key={idx} className="flex flex-col justify-between bg-neutral-50/60 border border-neutral-200 rounded-2xl p-8 hover:border-neutral-400 transition-colors">
                <div className="flex flex-col gap-4">
                  <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-neutral-200 w-fit">
                    {proj.category}
                  </span>
                  <h3 className="text-xl font-medium text-neutral-900 tracking-tight">{proj.title}</h3>
                  <p className="text-xs font-semibold text-neutral-500">Client: {proj.client}</p>
                  <p className="text-xs text-neutral-600 leading-relaxed pt-2">{proj.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organizational Hierarchy / Organogram Structure */}
        <div className="flex flex-col gap-14 pt-10 border-t border-neutral-200">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-3">
            <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Governance Structure</span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-neutral-900">
              Organizational Hierarchy.
            </h2>
            <p className="text-neutral-500 text-sm md:text-base">
              Clear administrative and operational lines ensuring executive accountability and rapid departmental execution.
            </p>
          </div>

          {/* Organogram Visual Tree */}
          <div className="flex flex-col items-center gap-8 w-full max-w-4xl mx-auto pt-6">
            
            {/* Level 1: CEO & Board */}
            <div className="w-full sm:w-80 bg-black text-white rounded-2xl p-6 text-center shadow-md flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Executive Leadership</span>
              <h3 className="text-lg font-medium">Chief Executive Officer (CEO)</h3>
              <span className="text-xs text-neutral-400">nahid@gblent.com</span>
            </div>

            {/* Connecting Vertical Line */}
            <div className="w-0.5 h-10 bg-neutral-300" />

            {/* Level 2: Core Divisions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
              
              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 text-center flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Operations</span>
                <h4 className="text-sm font-semibold text-neutral-900">Administration</h4>
                <span className="text-xs text-neutral-500">admin@gblent.com</span>
              </div>

              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 text-center flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Finance & Audit</span>
                <h4 className="text-sm font-semibold text-neutral-900">Accounts & Billing</h4>
                <span className="text-xs text-neutral-500">accounts@gblent.com</span>
              </div>

              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 text-center flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Engineering</span>
                <h4 className="text-sm font-semibold text-neutral-900">Technical Support</h4>
                <span className="text-xs text-neutral-500">technical@gblent.com</span>
              </div>

            </div>

            {/* Connecting Vertical Line */}
            <div className="w-0.5 h-10 bg-neutral-300" />

            {/* Level 3: Specialized Field Units */}
            <div className="w-full bg-neutral-100 border border-neutral-200 rounded-2xl p-6 text-center">
              <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold block mb-2">Field Execution Units</span>
              <p className="text-xs text-neutral-700 font-medium leading-relaxed">
                Medical Equipment Supply &bull; Digital Display Command Boards &bull; Drone & Robotic Systems &bull; GBL Jute Export (Spain & Gulf)
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}