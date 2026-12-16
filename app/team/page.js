"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/team";
import TeamPhoto from "@/components/team/TeamPhoto";

const PHOTO_SIZES =
  "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";

export default function TeamPage() {
  return (
    <div className='w-full bg-white text-neutral-900 pt-32 pb-24 overflow-hidden'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-20'>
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

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className='group flex flex-col justify-between bg-neutral-50 border border-neutral-200/80 rounded-3xl overflow-hidden hover:border-neutral-400 hover:shadow-xl transition-all duration-300'
            >
              <div className='relative overflow-hidden'>
                <TeamPhoto
                  src={member.image}
                  alt={member.name}
                  sizes={PHOTO_SIZES}
                  priority={index < 3}
                />
                <div className='absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20'>
                  {member.rank}
                </div>
                <div className='absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-neutral-900 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-neutral-200'>
                  {member.department}
                </div>
              </div>

              <div className='p-6 md:p-8 flex flex-col gap-6 flex-grow justify-between'>
                <div className='flex flex-col gap-2'>
                  <h2 className='text-xl font-medium text-neutral-900 tracking-tight'>
                    {member.name}
                  </h2>
                  <span className='text-xs font-semibold text-neutral-500 uppercase tracking-wider'>
                    {member.role}
                  </span>
                  <p className='text-xs text-neutral-600 leading-relaxed pt-2'>
                    {member.bio}
                  </p>
                </div>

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

                <div className='flex flex-col gap-2 bg-white border border-neutral-200/80 rounded-xl p-4'>
                  <span className='text-[10px] font-semibold uppercase tracking-wider text-neutral-400'>
                    Work Experience Insight
                  </span>
                  <p className='text-xs text-neutral-700 italic leading-relaxed'>
                    {member.opinion}
                  </p>
                </div>

                <a
                  href={`mailto:${member.email}`}
                  className='inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 hover:underline'
                >
                  <Mail className='w-3.5 h-3.5' />
                  <span>{member.email}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
