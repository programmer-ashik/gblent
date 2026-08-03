"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Mail, Share2, ArrowRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/constans/data";

export default function Team({ members = TEAM_MEMBERS }) {
  return (
    <section className='w-full py-28 bg-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-20'>
        {/* Section Header */}
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-6'>
          <div className='flex flex-col gap-3 max-w-xl'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200 w-fit'>
              Leadership & Experts
            </span>
            <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
              Meet Our Executive Team.
            </h2>
          </div>
          <Link
            href='/team'
            className='inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black hover:opacity-70 transition-opacity'
          >
            <span>View Full Chain of Command</span>
            <ArrowRight className='w-4 h-4' />
          </Link>
        </div>

        {/* Team Grid Cards */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className='group flex flex-col bg-neutral-50/60 border border-neutral-200/80 rounded-2xl overflow-hidden hover:border-neutral-400 hover:shadow-xl transition-all duration-300'
            >
              {/* Member Image Container */}
              <div className='relative w-full h-72 bg-neutral-200 overflow-hidden'>
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className='object-cover object-top group-hover:scale-105 transition-transform duration-500'
                />
                {/* Rank / Department Badge */}
                <div className='absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20'>
                  {member.rank}
                </div>
              </div>

              {/* Member Info & Bio */}
              <div className='p-6 flex flex-col flex-grow justify-between gap-6'>
                <div className='flex flex-col gap-2'>
                  <h3 className='text-lg font-medium text-neutral-900 tracking-tight group-hover:text-black transition-colors'>
                    {member.name}
                  </h3>
                  <span className='text-xs font-semibold text-neutral-500 uppercase tracking-wider'>
                    {member.role}
                  </span>
                  <p className='text-xs text-neutral-600 leading-relaxed font-normal pt-2 line-clamp-3'>
                    {member.bio}
                  </p>
                </div>

                {/* Social & Contact Links */}
                <div className='flex items-center gap-3 pt-4 border-t border-neutral-200/60'>
                  {member.socials.profileUrl && (
                    <a
                      href={member.socials.profileUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={`${member.name}'s Profile`}
                      className='w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-black hover:text-white hover:border-black transition-all'
                    >
                      <Share2 className='w-3.5 h-3.5' />
                    </a>
                  )}
                  {member.socials.website && (
                    <a
                      href={member.socials.website}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={`${member.name}'s Website`}
                      className='w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-black hover:text-white hover:border-black transition-all'
                    >
                      <Globe className='w-3.5 h-3.5' />
                    </a>
                  )}
                  {member.socials.email && (
                    <a
                      href={`mailto:${member.socials.email}`}
                      aria-label={`Email ${member.name}`}
                      className='w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-black hover:text-white hover:border-black transition-all'
                    >
                      <Mail className='w-3.5 h-3.5' />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
