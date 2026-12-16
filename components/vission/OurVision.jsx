"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function VisionItem({ section }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
        section.reverse ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div className='w-full lg:w-1/2 flex items-center justify-center'>
        <div className='relative w-full aspect-video rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200/60 shadow-md'>
          <Image
            src={section.image}
            alt={section.title}
            fill
            className='object-cover'
          />
          <div className='absolute inset-0 bg-black/20 pointer-events-none' />
        </div>
      </div>

      <div className='w-full lg:w-1/2 flex flex-col items-start gap-6'>
        <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
          {section.subtitle}
        </span>

        <h3 className='text-2xl md:text-4xl font-medium tracking-tight text-neutral-900 leading-tight'>
          {section.title}
        </h3>

        <p className='text-neutral-600 text-base md:text-lg leading-relaxed font-normal'>
          {section.description}
        </p>

        <div className='flex flex-wrap items-center gap-4 pt-2'>
          <Link
            href={section.primaryCta.path}
            className='inline-flex items-center gap-2 bg-black text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-neutral-800 transition-all shadow-md'
          >
            {section.primaryCta.text}
            <ArrowRight className='w-3.5 h-3.5' />
          </Link>

          <Link
            href={section.secondaryCta.path}
            className='inline-flex items-center gap-2 bg-neutral-100 text-neutral-900 border border-neutral-200 font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-all'
          >
            {section.secondaryCta.text}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function OurVision({ sections = [] }) {
  return (
    <section className='w-full py-28 bg-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-24'>
        <div className='flex flex-col items-center text-center max-w-2xl mx-auto gap-4'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3 py-1.5 rounded-full border border-neutral-200'>
            Mission & Vision
          </span>
          <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
            Driving Bangladesh&apos;s Technological Advancement.
          </h2>
          <p className='text-neutral-500 text-sm md:text-base leading-relaxed'>
            Committed to delivering innovative, reliable, and sustainable
            technology solutions for national organizations.
          </p>
        </div>

        <div className='flex flex-col gap-20 md:gap-32'>
          {sections.map((section) => (
            <VisionItem key={section.id} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
}
