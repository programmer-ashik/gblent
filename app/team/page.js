// app/team/page.jsx (or components/TeamPage.jsx)
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Shield,
  Award,
  Calendar,
  Quote,
  Mail,
  ExternalLink,
} from "lucide-react";
import { TEAM_MEMBERS } from "@/constans/data";

// Team dataset reflecting chain of command, portfolio details, rank, experience, and personal quotes

export default function TeamPage() {
  const leader = TEAM_MEMBERS.find((m) => m.isLeader);
  const teamMembers = TEAM_MEMBERS.filter((m) => !m.isLeader);

  return (
    <div className='w-full bg-white text-neutral-900 pt-32 pb-24 overflow-hidden'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-28'>
        {/* Hero Section */}
        <div className='flex flex-col items-center text-center max-w-3xl mx-auto gap-6'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200'>
            Chain of Command & Leadership
          </span>
          <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
            The Minds Driving GBLent Forward.
          </h1>
          <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
            GBLent stands as a beacon of advanced technological integration,
            secure hardware infrastructure, and international sustainable trade.
            Meet the specialized executive and operational unit leaders who
            guide our mission.
          </p>
        </div>

        {/* Chain of Command: Tier 1 - CEO / Executive Leader */}
        {leader && (
          <div className='flex flex-col items-center gap-10'>
            <div className='flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              <Shield className='w-4 h-4 text-black' />
              <span>Tier 1: Executive Command</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className='w-full bg-neutral-950 text-white rounded-3xl p-8 md:p-14 flex flex-col lg:flex-row items-center gap-12 shadow-2xl border border-neutral-800'
            >
              {/* Leader Photo */}
              <div className='relative w-48 h-56 md:w-60 md:h-72 rounded-2xl overflow-hidden bg-neutral-800 shrink-0 border border-neutral-700'>
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className='object-cover object-top'
                />
                <div className='absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20'>
                  {leader.rank}
                </div>
              </div>

              {/* Leader Info & Portfolio */}
              <div className='flex flex-col gap-6 flex-grow'>
                <div className='flex flex-col gap-2'>
                  <span className='text-xs font-semibold text-neutral-400 uppercase tracking-wider'>
                    {leader.department}
                  </span>
                  <h2 className='text-3xl md:text-4xl font-medium tracking-tight text-white'>
                    {leader.name}
                  </h2>
                  <span className='text-sm font-medium text-neutral-300'>
                    {leader.role}
                  </span>
                </div>

                {/* Metrics Bar */}
                <div className='grid grid-cols-2 sm:grid-cols-3 gap-6 py-4 border-y border-neutral-800'>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[11px] text-neutral-400 uppercase tracking-wider font-medium'>
                      Experience
                    </span>
                    <span className='text-sm font-semibold text-white'>
                      {leader.experience}
                    </span>
                  </div>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[11px] text-neutral-400 uppercase tracking-wider font-medium'>
                      Active Since
                    </span>
                    <span className='text-sm font-semibold text-white'>
                      {leader.workSince}
                    </span>
                  </div>
                  <div className='flex flex-col gap-1 col-span-2 sm:col-span-1'>
                    <span className='text-[11px] text-neutral-400 uppercase tracking-wider font-medium'>
                      Direct Contact
                    </span>
                    <a
                      href={`mailto:${leader.email}`}
                      className='text-sm font-semibold text-white hover:underline truncate'
                    >
                      {leader.email}
                    </a>
                  </div>
                </div>

                {/* Personal Opinion / Quote */}
                <div className='flex flex-col gap-3 bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6'>
                  <div className='flex items-center gap-2 text-neutral-400'>
                    <Quote className='w-4 h-4 text-white' />
                    <span className='text-xs uppercase tracking-wider font-semibold'>
                      {`Leader's Perspective`}
                    </span>
                  </div>
                  <p className='text-sm text-neutral-300 italic leading-relaxed'>
                    {leader.opinion}&quot;
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Connecting Line */}
        <div className='w-0.5 h-12 bg-neutral-300 mx-auto' />

        {/* Chain of Command: Tier 2 - Operational Directors & Unit Leads */}
        <div className='flex flex-col gap-12'>
          <div className='flex flex-col items-center text-center gap-2'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Tier 2: Operational Units & Departmental Leads
            </span>
            <h2 className='text-2xl md:text-3xl font-medium tracking-tight text-neutral-900'>
              Specialized Division Members.
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className='group flex flex-col justify-between bg-neutral-50 border border-neutral-200/80 rounded-3xl overflow-hidden hover:border-neutral-400 hover:shadow-xl transition-all duration-300'
              >
                {/* Member Image & Badge */}
                <div className='relative w-full h-72 bg-neutral-200 overflow-hidden'>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className='object-cover object-top group-hover:scale-105 transition-transform duration-500'
                  />
                  <div className='absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20'>
                    {member.rank}
                  </div>
                  <div className='absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-neutral-900 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-neutral-200'>
                    {member.department}
                  </div>
                </div>

                {/* Member Portfolio Details */}
                <div className='p-6 md:p-8 flex flex-col gap-6 flex-grow justify-between'>
                  <div className='flex flex-col gap-2'>
                    <h3 className='text-xl font-medium text-neutral-900 tracking-tight'>
                      {member.name}
                    </h3>
                    <span className='text-xs font-semibold text-neutral-500 uppercase tracking-wider'>
                      {member.role}
                    </span>
                    <p className='text-xs text-neutral-600 leading-relaxed pt-2'>
                      {member.bio}
                    </p>
                  </div>

                  {/* Portfolio Metrics */}
                  <div className='grid grid-cols-2 gap-4 py-4 border-y border-neutral-200/80 text-xs'>
                    <div className='flex flex-col'>
                      <span className='text-neutral-400 uppercase tracking-wider text-[10px] font-medium'>
                        Experience
                      </span>
                      <span className='font-semibold text-neutral-900'>
                        {member.experience}
                      </span>
                    </div>
                    <div className='flex flex-col'>
                      <span className='text-neutral-400 uppercase tracking-wider text-[10px] font-medium'>
                        Active Since
                      </span>
                      <span className='font-semibold text-neutral-900'>
                        {member.workSince}
                      </span>
                    </div>
                  </div>

                  {/* Work Experience Opinion */}
                  <div className='flex flex-col gap-2 bg-white border border-neutral-200/80 rounded-xl p-4'>
                    <span className='text-[10px] font-semibold uppercase tracking-wider text-neutral-400'>
                      Work Experience Insight
                    </span>
                    <p className='text-xs text-neutral-700 italic leading-relaxed'>
                      "{member.opinion}"
                    </p>
                  </div>

                  {/* Contact Action */}
                  <div className='flex items-center justify-between pt-2'>
                    <a
                      href={`mailto:${member.email}`}
                      className='inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 hover:underline'
                    >
                      <Mail className='w-3.5 h-3.5' />
                      <span>{member.email}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
