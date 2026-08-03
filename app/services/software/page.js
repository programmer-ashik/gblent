"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  ChevronLeft,
  ChevronRight,
  Layers,
  GraduationCap,
  Boxes,
  Trophy,
  ExternalLink,
  ShieldCheck,
  Zap,
} from "lucide-react";

// Hero Carousel Dataset for Software Products & Enterprise Platforms
const HERO_CAROUSEL_SLIDES = [
  {
    id: "slide-1",
    title: "Crickflow - Cricket Tournament & Scoring Platform",
    subtitle:
      "Comprehensive live scoring, team management, and tournament orchestration built for sports enthusiasts and leagues.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782870/ChatGPT_Image_Aug_4_2026_12_46_03_AM_c4glua.png", // Replace with your local folder path or backend image URL
    link: "https://app.cricflow.innovexasolution.com/",
    badge: "Sports Tech",
  },
  {
    id: "slide-2",
    title: "Eduportal - Education Management System",
    subtitle:
      "All-in-one institution administration suite handling student enrollment, grading, fee tracking, and virtual classrooms.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782862/ChatGPT_Image_Aug_4_2026_12_47_09_AM_yzmoug.png", // Replace with your local folder path or backend image URL
    link: "http://app.eduportal.innovexasolution.com/",
    badge: "EdTech Suite",
  },
  {
    id: "slide-3",
    title: "Inventory Management System",
    subtitle:
      "Real-time stock control, multi-warehouse tracking, automated reordering, and deep analytics for modern enterprises.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782862/ChatGPT_Image_Aug_4_2026_12_45_55_AM_g9ify5.png", // Replace with your local folder path or backend image URL
    link: "https://app.inventory.innovexasolution.com/",
    badge: "Enterprise SaaS",
  },
];

// Software Platform Breakdown Cards/Blog Posts Data
const SOFTWARE_PLATFORMS = [
  {
    id: "soft-01",
    category: "Sports Management Platform",
    title: "Crickflow: Redefining Cricket Scoring and Tournament Operations",
    date: "August 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782870/ChatGPT_Image_Aug_4_2026_12_46_03_AM_c4glua.png", // Replace with your local folder path or backend image URL
    link: "https://app.cricflow.innovexasolution.com/",
    buttonText: "Purchase / Access Crickflow",
    excerpt:
      "A feature-rich digital ecosystem designed for cricket leagues, clubs, and tournament organizers to manage live ball-by-ball scoring and player statistics seamlessly.",
    content:
      "Cricflow eliminates manual scorekeeping friction by providing real-time digital scoring, automated tournament fixtures, rich player profile analytics, and instant public leaderboards. Built with a high-concurrency cloud architecture, it ensures zero lag during high-stakes matches while offering organizers complete control over team registrations, match schedules, and broadcast-ready scorecard overlays.",
    highlights: [
      "Real-time ball-by-ball digital scoring interface",
      "Automated tournament fixture and point-table generation",
      "Comprehensive player statistics and performance graphs",
    ],
  },
  {
    id: "soft-02",
    category: "Education Administration Suite",
    title: "Eduportal: Next-Generation Institutional Management & Learning",
    date: "July 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782862/ChatGPT_Image_Aug_4_2026_12_47_09_AM_yzmoug.png", // Replace with your local folder path or backend image URL
    link: "http://app.eduportal.innovexasolution.com/",
    buttonText: "Purchase / Access Eduportal",
    excerpt:
      "Streamlining academic workflows, student information systems, attendance tracking, and parent-teacher communication portals into a unified SaaS experience.",
    content:
      "Eduportal empowers schools, colleges, and training institutes to automate administrative overhead. From secure student enrollment and automated fee collection to robust gradebook management and exam scheduling, the platform bridges the gap between administrators, educators, and students. Its intuitive cloud dashboard ensures transparent institutional monitoring and effortless compliance reporting.",
    highlights: [
      "Centralized student information & attendance tracking",
      "Automated fee management and financial reporting",
      "Integrated educator gradebooks and parent communication portal",
    ],
  },
  {
    id: "soft-03",
    category: "Enterprise Inventory Control",
    title:
      "Inventory Management System: Precision Stock Control and Warehousing",
    date: "June 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782862/ChatGPT_Image_Aug_4_2026_12_45_55_AM_g9ify5.png", // Replace with your local folder path or backend image URL
    link: "https://app.inventory.innovexasolution.com/",
    buttonText: "Purchase / Access Inventory IMS",
    excerpt:
      "Advanced multi-warehouse inventory tracking, automated low-stock alerts, barcode scanning integration, and predictive supply chain analytics.",
    content:
      "Our Enterprise Inventory Management System is engineered to give businesses absolute visibility over their supply chain. Featuring real-time stock deductions, barcode-powered asset tagging, multi-location warehouse management, and supplier ledger integration, the platform minimizes holding costs and prevents stockouts. Actionable analytics dashboards provide deep insights into product movement velocity and seasonal purchasing trends.",
    highlights: [
      "Multi-warehouse inventory tracking and stock transfer",
      "Automated low-stock alerts and smart reordering",
      "Barcode scanning integration and detailed analytics",
    ],
  },
];

export default function Software() {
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
            <span className='text-xs uppercase tracking-widest text-indigo-600 font-semibold bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100'>
              Software & SaaS Division
            </span>
            <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
              Enterprise SaaS Platforms & Cloud Solutions.
            </h1>
            <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
              Explore our industry-leading software suites: Crickflow for sports
              management, Eduportal for educational institutions, and Inventory
              IMS for robust supply chain control.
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
                {/* Software Slide Full Screen Image */}
                <Image
                  src={HERO_CAROUSEL_SLIDES[currentSlide].image}
                  alt={HERO_CAROUSEL_SLIDES[currentSlide].title}
                  fill
                  priority
                  className='object-fite w-full h-full z-0 opacity-80'
                />

                {/* Background Gradient Overlay for Readability */}
                <div className='absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent z-10' />

                {/* Slide Content Caption & Purchase Button */}
                <div className='absolute bottom-10 left-8 md:left-14 right-8 md:right-14 z-20 flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-5xl'>
                  <div className='flex flex-col gap-2 max-w-2xl'>
                    <span className='text-xs uppercase tracking-widest text-indigo-400 font-semibold bg-indigo-950/80 px-3 py-1 rounded-md w-max border border-indigo-500/30'>
                      {HERO_CAROUSEL_SLIDES[currentSlide].badge}
                    </span>
                    <h2 className='text-2xl md:text-4xl font-medium text-white tracking-tight'>
                      {HERO_CAROUSEL_SLIDES[currentSlide].title}
                    </h2>
                    <p className='text-sm md:text-base text-neutral-300 leading-relaxed'>
                      {HERO_CAROUSEL_SLIDES[currentSlide].subtitle}
                    </p>
                  </div>
                  <a
                    href={HERO_CAROUSEL_SLIDES[currentSlide].link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm px-6 py-3.5 rounded-2xl transition-all shadow-lg hover:shadow-indigo-500/25 shrink-0'
                  >
                    <span>Purchase Platform</span>
                    <ExternalLink className='w-4 h-4' />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Navigation Buttons */}
            <div className='absolute bottom-8 right-8 z-30 hidden md:flex items-center gap-3'>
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
                    currentSlide === idx
                      ? "w-8 bg-indigo-500"
                      : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* FEATURE VISION HIGHLIGHT BANNER */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 py-10 px-2.5 md:px-12 border-y border-neutral-200/80 bg-gradient-to-b from-neutral-50/50 to-transparent rounded-3xl'>
          <div className='flex flex-col gap-3 p-6 bg-white rounded-2xl border border-neutral-200/80 shadow-sm'>
            <div className='w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100'>
              <Trophy className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Crickflow Sports Tech
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Seamless live tournament scoring, statistics tracking, and
              interactive league management.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-white rounded-2xl border border-neutral-200/80 shadow-sm'>
            <div className='w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100'>
              <GraduationCap className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Eduportal Management
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Complete administrative suite for schools and colleges covering
              admissions, fees, and grading.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-white rounded-2xl border border-neutral-200/80 shadow-sm'>
            <div className='w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100'>
              <Boxes className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Inventory IMS
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Advanced multi-location stock control, barcode integration, and
              real-time ledger accounting.
            </p>
          </div>
        </div>

        {/* SOFTWARE PLATFORMS JOURNAL / DETAIL SECTION */}
        <div className='flex flex-col gap-24'>
          <div className='flex flex-col items-center text-center gap-2'>
            <span className='text-xs uppercase tracking-widest text-indigo-600 font-semibold'>
              Platform Specifications
            </span>
            <h2 className='text-3xl md:text-4xl font-medium tracking-tight text-neutral-900'>
              Explore Our Software Products.
            </h2>
          </div>

          <div className='flex flex-col gap-20'>
            {SOFTWARE_PLATFORMS.map((platform, index) => (
              <motion.article
                key={platform.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className='flex flex-col gap-10 pb-24 border-b border-neutral-200/80 last:border-none last:pb-0'
              >
                {/* Meta Header */}
                <div className='flex items-center justify-between gap-4 px-2.5 md:px-12'>
                  <span className='text-xs uppercase tracking-wider font-semibold bg-indigo-600 text-white px-3.5 py-1.5 rounded-full shadow-sm'>
                    {platform.category}
                  </span>
                  <span className='text-xs font-semibold text-neutral-400 uppercase tracking-wider'>
                    {platform.date}
                  </span>
                </div>

                {/* Title & Purchase CTA Header */}
                <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-2.5 md:px-12'>
                  <h3 className='text-3xl md:text-4xl font-medium tracking-tight text-neutral-900 leading-snug max-w-3xl'>
                    {platform.title}
                  </h3>
                  <a
                    href={platform.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-indigo-600 text-white font-medium text-sm px-6 py-4 rounded-2xl transition-all shadow-lg shrink-0'
                  >
                    <span>{platform.buttonText}</span>
                    <ExternalLink className='w-4 h-4' />
                  </a>
                </div>

                {/* Featured Image Banner */}
                <div className='relative w-full h-[360px] md:h-[600px] bg-neutral-950 rounded-3xl overflow-hidden flex items-center justify-center p-8 shadow-xl'>
                  <Image
                    src={platform.image}
                    alt={platform.title}
                    fill
                    className='object-fite w-full h-full opacity-90'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent' />
                </div>

                {/* Content Grid */}
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4 px-2.5 md:px-12'>
                  {/* Left Column: Full Content */}
                  <div className='lg:col-span-7 flex flex-col gap-6'>
                    <h4 className='text-xl font-medium text-neutral-900 tracking-tight'>
                      System Overview & Capabilities
                    </h4>
                    <p className='text-neutral-600 text-sm md:text-base leading-relaxed'>
                      {platform.content}
                    </p>
                    <div className='bg-indigo-50/50 border border-indigo-100 rounded-2xl p-6 flex flex-col gap-2'>
                      <span className='text-xs font-semibold uppercase tracking-wider text-indigo-600'>
                        Executive Summary
                      </span>
                      <p className='text-sm text-neutral-700 italic leading-relaxed'>
                        {platform.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Key Technical Highlights */}
                  <div className='lg:col-span-5 flex flex-col gap-6 bg-neutral-50 border border-neutral-200/80 rounded-3xl p-8 shadow-sm'>
                    <h4 className='text-xs uppercase tracking-wider font-semibold text-neutral-400'>
                      Core Platform Modules
                    </h4>
                    <ul className='flex flex-col gap-4'>
                      {platform.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className='flex items-start gap-3 text-xs md:text-sm font-medium text-neutral-800'
                        >
                          <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0 mt-2' />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className='pt-4 mt-auto border-t border-neutral-200'>
                      <a
                        href={platform.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='w-full inline-flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 font-medium text-xs uppercase tracking-wider py-3 rounded-xl transition-all border border-indigo-200'
                      >
                        <span>Launch Demo / Purchase</span>
                        <ExternalLink className='w-3.5 h-3.5' />
                      </a>
                    </div>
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
