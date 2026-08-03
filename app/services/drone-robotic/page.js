"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  ChevronLeft,
  ChevronRight,
  Compass,
  ShieldAlert,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

// Hero Carousel Dataset (Drone and Robotic imagery with captions)
const HERO_CAROUSEL_SLIDES = [
  {
    id: "slide-1",
    title: "Autonomous Aerial Reconnaissance",
    subtitle:
      "High-precision surveillance nodes deployed for critical institutional sector monitoring.",
    image: "/slide1.jpg", // Replace with your local folder path or backend image URL
  },
  {
    id: "slide-2",
    title: "Modular Robotics & Engineering Kits",
    subtitle:
      "Empowering the next generation of engineers through advanced hardware architecture.",
    image: "/slide2.jpg", // Replace with your local folder path or backend image URL
  },
  {
    id: "slide-3",
    title: "Topographical Aerial Mapping Systems",
    subtitle:
      "Mapping 5,000+ square kilometers with millimeter-level accuracy and secure satellite relay.",
    image: "/slide3.jpg", // Replace with your local folder path or backend image URL
  },
];

// Blog Posts Data focusing on How We Work & Future Vision
const ROBOTICS_BLOG_POSTS = [
  {
    id: "blog-01",
    category: "Engineering Methodology",
    title: "How We Build Autonomous Drone Hardware from Ground to Sky",
    date: "August 2026",
    image: "/slide1.jpg", // Replace with your local folder path or backend image URL
    excerpt:
      "A deep dive into our rigorous engineering pipeline—from encrypted telemetry protocols and carbon-fiber airframe fabrication to automated sensor calibration under extreme weather conditions.",
    content:
      "At GBLent Autonomous Systems, building robotic hardware is a discipline of absolute precision. Every drone and surveillance node undergoes rigorous multi-stage testing. We begin with finite element analysis (FEA) on structural airframes to ensure zero fatigue during high-speed missions. Our firmware engineers then integrate military-grade encrypted telemetry channels, enabling seamless command relay even in saturated RF environments. Field testing involves simulated counter-measure drills and continuous stress testing under high humidity and sub-zero temperatures, ensuring uncompromising reliability for state and institutional deployment.",
    highlights: [
      "Finite element structural stress testing",
      "Military-grade RF encrypted telemetry channels",
      "Automated optical sensor calibration protocols",
    ],
  },
  {
    id: "blog-02",
    category: "Future Vision & Strategy",
    title: "The Vision 2030 Roadmap: Sovereign Robotics and AI Integration",
    date: "July 2026",
    image: "/slide2.jpg", // Replace with your local folder path or backend image URL
    excerpt:
      "Exploring our long-term strategic vision for autonomous logistics, AI-driven border protection grids, and nationwide youth technical training academies.",
    content:
      "Our Vision 2030 blueprint outlines the transition from remote-piloted hardware to fully autonomous, AI-driven robotic ecosystems. By integrating edge-AI processors directly into our drone arrays, our systems can perform real-time threat detection, automated terrain mapping, and autonomous obstacle avoidance without reliance on continuous ground-station connection. Concurrently, our technical foundation initiatives are expanding regional academies, equipping thousands of young engineers with hands-on robotics development skills to secure technological sovereignty for the future.",
    highlights: [
      "Edge-AI neural processor integration for real-time threat analysis",
      "Autonomous swarm-coordination algorithms",
      "National expansion of GBLent Youth Robotics Academies",
    ],
  },
  {
    id: "blog-03",
    category: "Field Operations & Deployment",
    title:
      "Field Deployment Journal: Topographical Surveying in Rugged Terrains",
    date: "June 2026",
    image: "/slide3.jpg", // Replace with your local folder path or backend image URL
    excerpt:
      "Real-world insights from our engineering teams operating long-range aerial survey drones across complex geographical landscapes and maritime borders.",
    content:
      "Deploying autonomous aerial survey units across complex terrain requires meticulous flight planning and redundant power systems. In recent missions along maritime border sectors, our long-range VTOL (Vertical Take-Off and Landing) drones mapped thousands of square kilometers of dense coastline in a single operational window. Equipped with multi-spectral thermal optics and LiDAR sensors, these systems delivered precise topographical overlays that enabled institutional partners to optimize infrastructure planning and security surveillance with unprecedented clarity.",
    highlights: [
      "Long-range VTOL airframe endurance testing",
      "Multi-spectral LiDAR and thermal optical data fusion",
      "Real-time transmission to encrypted mobile command units",
    ],
  },
];

export default function DroneRobotic() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance hero carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + HERO_CAROUSEL_SLIDES.length) % HERO_CAROUSEL_SLIDES.length,
    );
  };

  return (
    <div className='w-full pt-28 bg-white text-neutral-900 overflow-hidden'>
      <div className='w-full mx-auto px-6 md:px-0 flex flex-col gap-24'>
        {/* HERO SECTION WITH CAROUSEL */}
        <div className='flex flex-col gap-10'>
          {/* Header text */}
          <div className='flex flex-col items-center text-center max-w-3xl mx-auto gap-4'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200'>
              Autonomous Systems & Robotics Division
            </span>
            <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
              Engineering the Future of Flight & Robotics.
            </h1>
            <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
              Discover how our specialized engineering teams design
              high-precision drones and intelligent robotic frameworks,
              alongside our strategic vision for sovereign technological
              leadership.
            </p>
          </div>
          {/* Carousel Container */}
          <div className='relative w-full h-[420px] md:h-[560px] bg-neutral-950 overflow-hidden shadow-2xl rounded-3xl'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className='absolute inset-0 w-full h-full'
              >
                {/* Drone / Robotic Full Screen Image */}
                <Image
                  src={HERO_CAROUSEL_SLIDES[currentSlide].image}
                  alt={HERO_CAROUSEL_SLIDES[currentSlide].title}
                  fill
                  priority
                  className='object-cover w-full h-full z-0'
                />

                {/* Background Gradient Overlay for Readability */}
                <div className='absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent z-10' />

                {/* Slide Content Caption */}
                <div className='absolute bottom-10 left-8 md:left-14 right-8 md:right-14 z-20 flex flex-col gap-2 max-w-2xl'>
                  <span className='text-xs uppercase tracking-widest text-neutral-300 font-semibold'>
                    Featured Technology 0{currentSlide + 1} / 0
                    {HERO_CAROUSEL_SLIDES.length}
                  </span>
                  <h2 className='text-2xl md:text-4xl font-medium text-white tracking-tight'>
                    {HERO_CAROUSEL_SLIDES[currentSlide].title}
                  </h2>
                  <p className='text-sm md:text-base text-neutral-200 leading-relaxed'>
                    {HERO_CAROUSEL_SLIDES[currentSlide].subtitle}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Navigation Buttons */}
            <div className='absolute bottom-8 right-8 z-30 flex items-center gap-3'>
              <button
                onClick={prevSlide}
                aria-label='Previous Slide'
                className='w-10 h-10 rounded-full bg-black/40 hover:bg-white text-white hover:text-black border border-white/20 flex items-center justify-center transition-all backdrop-blur-md'
              >
                <ChevronLeft className='w-5 h-5' />
              </button>
              <button
                onClick={nextSlide}
                aria-label='Next Slide'
                className='w-10 h-10 rounded-full bg-black/40 hover:bg-white text-white hover:text-black border border-white/20 flex items-center justify-center transition-all backdrop-blur-md'
              >
                <ChevronRight className='w-5 h-5' />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className='absolute top-6 left-8 z-30 flex items-center gap-2'>
              {HERO_CAROUSEL_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    currentSlide === idx ? "w-8 bg-white" : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* FEATURE VISION HIGHLIGHT BANNER */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 py-10 px-2.5 md:px-12 border-y border-neutral-200/80'>
          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <Target className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Mission Accuracy
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Engineering sub-centimeter GPS positioning and automated thermal
              tracking for critical defense and survey tasks.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <Zap className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Autonomous Edge AI
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Developing on-board neural processing units for real-time threat
              recognition and independent flight decisions.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <Compass className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Future Vision 2030
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Expanding national youth robotics academies and autonomous
              maritime logistics corridors across global markets.
            </p>
          </div>
        </div>

        {/* BLOG POSTS JOURNAL SECTION */}
        <div className='flex flex-col gap-24'>
          <div className='flex flex-col items-center text-center gap-2'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              In-Depth Documentation
            </span>
            <h2 className='text-3xl md:text-4xl font-medium tracking-tight text-neutral-900'>
              Robotics & Drone Journal.
            </h2>
          </div>

          <div className='flex flex-col '>
            {ROBOTICS_BLOG_POSTS.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className='flex flex-col gap-10 pb-24 border-b border-neutral-200/80 last:border-none last:pb-0'
              >
                {/* Meta Header */}
                <div className='flex items-center justify-between gap-4 px-2.5 md:px-12'>
                  <span className='text-xs uppercase tracking-wider font-semibold bg-black text-white px-3.5 py-1.5 rounded-full'>
                    {post.category}
                  </span>
                  <span className='text-xs font-semibold text-neutral-400 uppercase tracking-wider'>
                    {post.date}
                  </span>
                </div>

                {/* Blog Title */}
                <h3 className='text-3xl md:text-4xl font-medium tracking-tight text-neutral-900 leading-snug px-2.5 md:px-12'>
                  {post.title}
                </h3>

                {/* Featured Image Banner */}
                <div className='relative w-full h-[360px] md:h-[500px] bg-neutral-950 rounded-3xl overflow-hidden flex items-center justify-center p-8 shadow-xl'>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className='object-cover w-full h-full'
                  />
                </div>

                {/* Content Grid */}
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4 px-2.5 md:px-12'>
                  {/* Left Column: Full Content */}
                  <div className='lg:col-span-7 flex flex-col gap-6'>
                    <h4 className='text-xl font-medium text-neutral-900 tracking-tight'>
                      Engineering Breakdown & Insights
                    </h4>
                    <p className='text-neutral-600 text-sm md:text-base leading-relaxed'>
                      {post.content}
                    </p>
                    <div className='bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6 flex flex-col gap-2'>
                      <span className='text-xs font-semibold uppercase tracking-wider text-neutral-400'>
                        Executive Summary
                      </span>
                      <p className='text-sm text-neutral-700 italic leading-relaxed'>
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Key Technical Highlights */}
                  <div className='lg:col-span-5 flex flex-col gap-6 bg-neutral-50/60 border border-neutral-200/80 rounded-3xl p-8'>
                    <h4 className='text-xs uppercase tracking-wider font-semibold text-neutral-400'>
                      Key Technical Milestones
                    </h4>
                    <ul className='flex flex-col gap-4'>
                      {post.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className='flex items-start gap-3 text-xs md:text-sm font-medium text-neutral-800'
                        >
                          <span className='w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-2' />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
