// components/OurVision.jsx
"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Pause } from "lucide-react";

const VISION_SECTIONS = [
  {
    id: "jute-export",
    title: "Global Jute Export: Spain & Gulf Markets",
    subtitle: "Sustainable Trade",
    description:
      "At GBLjute.com, we specialize in bridging eco-friendly heritage with global demand. We proudly source and export premium, sustainable jute products to international partners across Spain and the Gulf countries, championing environmental responsibility worldwide.",
    videoUrl:
      "https://res.cloudinary.com/dba0ebn3c/video/upload/v1785701231/GBLJute_yzshbb.mp4", // Replace with your Cloudinary video URL
    primaryCta: { text: "Learn More", path: "/export" },
    secondaryCta: { text: "Our Contribution", path: "/sustainability" },
    reverse: false, // Video on the left side
    aspectRatio: "square", // 1:1 Square layout constraint
  },
  {
    id: "robotics-education",
    title: "Empowering Children Through Robotics",
    subtitle: "Next-Gen Education",
    description:
      "We are deeply invested in building future innovators. Through our specialized robotics institution programs designed specifically for children, we nurture creative problem-solving, engineering foundations, and technical literacy from an early age.",
    videoUrl:
      "https://res.cloudinary.com/dba0ebn3c/video/upload/v1784752184/Robot_Drone_xwpxn7.mp4", // Replace with your Cloudinary video URL
    primaryCta: { text: "Learn More", path: "/robotics" },
    secondaryCta: { text: "Our Contribution", path: "/community" },
    reverse: true, // Video on the right side (reversed)
    aspectRatio: "video", // 16:9 Standard widescreen layout constraint
  },
];

// Individual Vision Item Component with independent video playback state
function VisionItem({ section }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
  };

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
      {/* Video Container with Aspect Ratio Enforcement */}
      <div className='w-full lg:w-1/2 flex items-center justify-center'>
        <div
          className={`relative w-full rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200/60 shadow-md group ${
            section.aspectRatio === "square"
              ? "aspect-square max-w-[480px] mx-auto" // 1:1 Square container for GBLjute
              : "aspect-video" // 16:9 Widescreen container for Robotics/Drone
          }`}
        >
          <video
            ref={videoRef}
            src={section.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className='absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700'
          />
          {/* Subtle dark gradient overlay */}
          <div className='absolute inset-0 bg-black/20 pointer-events-none' />

          {/* Bottom Play/Pause Control Button */}
          <button
            onClick={togglePlayPause}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className='absolute bottom-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-black/80 transition-colors shadow-lg'
          >
            {isPlaying ? (
              <Pause className='w-4 h-4' />
            ) : (
              <Play className='w-4 h-4' />
            )}
          </button>
        </div>
      </div>

      {/* Content Container */}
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

        {/* Action Buttons */}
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

export default function OurVision() {
  return (
    <section className='w-full py-28 bg-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-24'>
        {/* Section Heading */}
        <div className='flex flex-col items-center text-center max-w-2xl mx-auto gap-4'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3 py-1.5 rounded-full border border-neutral-200'>
            Our Core Vision
          </span>
          <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
            Driving Impact Across Industries & Communities.
          </h2>
          <p className='text-neutral-500 text-sm md:text-base leading-relaxed'>
            From sustainable global trade networks to empowering the next
            generation of technological minds, our vision is built on purposeful
            innovation.
          </p>
        </div>

        {/* Dynamic Alternating Sections */}
        <div className='flex flex-col gap-20 md:gap-32'>
          {VISION_SECTIONS.map((section) => (
            <VisionItem key={section.id} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
}
