"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scan,
  ChevronLeft,
  ChevronRight,
  FileCheck,
  Database,
  Layers,
  Zap,
} from "lucide-react";

// Hero Carousel Dataset for Enterprise Scanners & Digitization
const HERO_CAROUSEL_SLIDES = [
  {
    id: "slide-1",
    title: "High-Speed Institutional Document Scanners",
    subtitle:
      "Enterprise-grade throughput designed for automated archival, rapid batch scanning, and paperless workflows.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785777264/ChatGPT_Image_Aug_3_2026_11_10_35_PM_qhubrg.png", // Replace with your local folder path or backend image URL
  },
  {
    id: "slide-2",
    title: "Optical Character Recognition (OCR) Arrays",
    subtitle:
      "Advanced neural text extraction delivering searchable, structured data from multi-lingual historical records.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785777264/ChatGPT_Image_Aug_3_2026_11_13_48_PM_rfgj70.png", // Replace with your local folder path or backend image URL
  },
];

// Blog Posts Data focusing on Digitization Workflows & Future Vision for Scanners
const SCANNER_BLOG_POSTS = [
  {
    id: "blog-01",
    category: "Capture Engineering",
    title:
      "High-Throughput Optical Capture: Speed, Precision, and Document Integrity",
    date: "August 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785777264/ChatGPT_Image_Aug_3_2026_11_10_35_PM_qhubrg.png", // Replace with your local folder path or backend image URL
    excerpt:
      "An inside look at our frictionless feed mechanics, ultrasonic double-feed detection, and lossless sensor calibration for massive archives.",
    content:
      "At GBLent Scanner & Digitization Division, handling fragile historical records alongside high-speed corporate documents requires precision engineering. Our scanners feature active roller separation systems and ultrasonic multi-feed sensors to prevent paper jams and document tearing. Coupled with dual-CCD sensors and true-color LED illumination, every pass captures sub-millimeter textual details, stamps, and watermarks without degradation, ensuring complete data fidelity for legal and governmental archives.",
    highlights: [
      "Active roller separation & ultrasonic multi-feed detection",
      "Dual-CCD high-resolution sensor array integration",
      "True-color LED illumination with zero warm-up time",
    ],
  },
  {
    id: "blog-02",
    category: "Future Vision & Strategy",
    title:
      "The Vision 2030 Roadmap: Autonomous Document Indexing and Neural OCR",
    date: "July 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785777264/ChatGPT_Image_Aug_3_2026_11_13_48_PM_rfgj70.png", // Replace with your local folder path or backend image URL
    excerpt:
      "Exploring our long-term shift toward decentralized AI classification, instant multi-lingual transcription, and automated metadata tagging.",
    content:
      "Our Vision 2030 framework for document digitization introduces local neural processing units directly embedded inside capture hardware. These on-board accelerators classify document types, redact sensitive personally identifiable information (PII), and generate structured JSON metadata in real time without routing raw files through third-party servers. Alongside this, our software suites are expanding to support legacy script decryption and automated cross-referencing across vast institutional repositories.",
    highlights: [
      "On-board neural PII redaction and classification",
      "Zero-server-dependency local JSON metadata extraction",
      "Legacy multi-lingual script transcription models",
    ],
  },
];

export default function Scanner() {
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
              Scanners & Digitization Division
            </span>
            <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
              High-Throughput Capture & Secure Archival Suites.
            </h1>
            <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
              Discover our enterprise document scanners, neural OCR extraction
              engines, and encrypted archiving workflows built for institutional
              efficiency.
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
                {/* Scanner Full Screen Image */}
                <Image
                  src={HERO_CAROUSEL_SLIDES[currentSlide].image}
                  alt={HERO_CAROUSEL_SLIDES[currentSlide].title}
                  fill
                  priority
                  className='object-fite w-full h-full z-0'
                />

                {/* Background Gradient Overlay for Readability */}
                <div className='absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent z-10' />

                {/* Slide Content Caption */}
                <div className='absolute bottom-10 left-8 md:left-14 right-8 md:right-14 z-20 flex flex-col gap-2 max-w-2xl'>
                  <span className='text-xs uppercase tracking-widest text-neutral-300 font-semibold'>
                    Featured Capture Unit 0{currentSlide + 1} / 0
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
              <Scan className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Rapid Throughput
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              High-speed ADF feeding mechanics designed for uninterrupted bulk
              archiving operations.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <FileCheck className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Neural OCR Accuracy
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Advanced optical character recognition extracting structured data
              with near-perfect fidelity.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <Database className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Secure Vault Vaults
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Hardware-secured TPM encryption pipelines protecting sensitive
              institutional documents.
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
              Scanner & Digitization Journal.
            </h2>
          </div>

          <div className='flex flex-col'>
            {SCANNER_BLOG_POSTS.map((post, index) => (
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
                <div className='relative w-full h-[360px] md:h-[600px] bg-neutral-950 rounded-3xl overflow-hidden flex items-center justify-center p-8 shadow-xl'>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className='object-fite w-full h-full'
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
