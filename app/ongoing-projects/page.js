"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Activity,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { ONGOING_PROJECTS } from "@/constans/data";

export default function OngoingProjectsPage({
  initialProjects = ONGOING_PROJECTS,
}) {
  const [projects, setProjects] = useState(initialProjects);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchProjectsFromApi() {
      setLoading(true);
      try {
        // Simulated future API fetch hook: const res = await fetch('/api/ongoing-projects');
        setTimeout(() => {
          setProjects(initialProjects);
          setLoading(false);
        }, 400);
      } catch (error) {
        console.error("Failed to load ongoing projects:", error);
        setLoading(false);
      }
    }
    fetchProjectsFromApi();
  }, [initialProjects]);

  return (
    <div className='w-full text-neutral-900 pt-32 pb-28 overflow-hidden'>
      <div className='w-full mx-auto px-6 md:px-8 gap-24'>
        {/* Page Header */}
        <div className='flex flex-col items-center text-center w-full md:min-w-7xl mx-auto gap-6 py-8'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200'>
            Field Reports & Deployments
          </span>
          <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
            Ongoing Projects Journal.
          </h1>
          <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
            In-depth documentation of our active institutional hardware
            deployments, international trade logistics, and engineering
            milestones.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className='flex items-center justify-center py-24'>
            <div className='w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin' />
          </div>
        ) : (
          /* Blog Feed Layout */
          <div className='flex flex-col items-center gap-24 bg-white w-full'>
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className='flex flex-col gap-10 pb-20 border-b border-neutral-200/80 last:border-none last:pb-0'
              >
                {/* Meta Header */}
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                  <div className='flex items-center gap-3'>
                    <span className='text-xs uppercase tracking-wider font-semibold bg-black text-white px-3 py-1 rounded-full'>
                      {project.category}
                    </span>
                    <span className='text-xs font-semibold text-neutral-400 uppercase tracking-wider'>
                      {project.status}
                    </span>
                  </div>
                  <div className='flex items-center gap-6 text-xs text-neutral-500'>
                    <div className='flex items-center gap-1.5'>
                      <Calendar className='w-4 h-4 text-neutral-400' />
                      <span>Start: {project.startDate}</span>
                    </div>
                    <div className='flex items-center gap-1.5'>
                      <Clock className='w-4 h-4 text-neutral-400' />
                      <span>Est. End: {project.possibleEndDate}</span>
                    </div>
                  </div>
                </div>

                {/* Project Title */}
                <h2 className='text-3xl md:text-4xl font-medium tracking-tight text-neutral-900 leading-snug'>
                  {project.title}
                </h2>

                {/* Large Featured Image Banner */}
                <div className='relative w-full h-[380px] md:min-h-screen bg-neutral-950 rounded-3xl overflow-hidden flex items-center justify-center p-8 shadow-xl'>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className='object-fit rounded-3xl'
                  />
                </div>

                {/* Detailed Blog Body Layout */}
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4'>
                  {/* Left Column: Description & Today's Progress */}
                  <div className='lg:col-span-7 flex flex-col gap-8'>
                    <div className='flex flex-col gap-4'>
                      <h3 className='text-xl font-medium text-neutral-900 tracking-tight'>
                        Project Overview & Objectives
                      </h3>
                      <p className='text-neutral-600 text-sm md:text-base leading-relaxed'>
                        {project.description ||
                          "This mission-critical deployment encompasses multi-tier hardware integration, rigorous security verification, and seamless synchronization with institutional operations to ensure maximum uptime and performance under extreme operational conditions."}
                      </p>
                    </div>

                    {/* Today's Progress Highlight Box */}
                    <div className='flex flex-col gap-3 bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6'>
                      <div className='flex items-center gap-2 text-neutral-900'>
                        <Activity className='w-4 h-4 text-emerald-600' />
                        <span className='text-xs uppercase tracking-wider font-semibold'>
                          {` Today's Progress Report`}
                        </span>
                      </div>
                      <p className='text-sm text-neutral-700 leading-relaxed font-medium'>
                        {project.todayProgress}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Progress Bar & Responsible Team */}
                  <div className='lg:col-span-5 flex flex-col gap-8 bg-neutral-50/60 border border-neutral-200/80 rounded-3xl p-8'>
                    {/* Progress Bar Section */}
                    <div className='flex flex-col gap-3'>
                      <div className='flex justify-between items-center text-xs font-semibold'>
                        <span className='text-neutral-500 uppercase tracking-wider'>
                          Completion Milestone
                        </span>
                        <span className='text-neutral-900'>
                          {project.progressPercentage}%
                        </span>
                      </div>
                      <div className='w-full h-3 bg-neutral-200 rounded-full overflow-hidden'>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${project.progressPercentage}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className='h-full bg-black rounded-full'
                        />
                      </div>
                    </div>

                    {/* Responsible Team Division */}
                    <div className='flex flex-col gap-4 pt-4 border-t border-neutral-200/80'>
                      <div className='flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-neutral-400'>
                        <Users className='w-4 h-4' />
                        <span>Responsible Command & Team</span>
                      </div>

                      <div className='flex flex-col gap-3'>
                        {project.responsibleTeam.map((member, idx) => (
                          <div
                            key={idx}
                            className='flex flex-col bg-white border border-neutral-200/80 rounded-xl p-4 gap-1'
                          >
                            <span className='text-sm font-semibold text-neutral-900'>
                              {member.name}
                            </span>
                            <span className='text-xs text-neutral-500 font-medium'>
                              {member.role}
                            </span>
                            <a
                              href={`mailto:${member.email}`}
                              className='text-xs text-black font-semibold hover:underline pt-1 truncate'
                            >
                              {member.email}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
