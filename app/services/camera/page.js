"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera as CameraIcon,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Sliders,
  Zap,
} from "lucide-react";

// Hero Carousel Dataset for WebCameras & Accessories
const HERO_CAROUSEL_SLIDES = [
  {
    id: "slide-1",
    title: "4K Ultra-HD Institutional WebCameras",
    subtitle:
      "Engineered for high-security video conferencing, remote monitoring, and secure enterprise communications.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776000/conference_camera_kjb7n1.png",
  },
  {
    id: "slide-2",
    title: "Thermal & Low-Light Optical Lenses",
    subtitle:
      "Precision sensor arrays designed for uncompromised visibility in absolute darkness or dense fog.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776361/Smart_Video_Conferencing_Solutions_for_Better_Collaboration_tqw1mn.jpg",
  },
  {
    id: "slide-3",
    title: "Encrypted Mounting & Hardware Accessories",
    subtitle:
      "Modular mounts, secure cabling, and ruggedized casings built to military-grade specifications.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776366/3D_Photography_Website_Design____Introducing_My_3D_Photography_Website_Design__Your_photos_deserve_more_than_just_storage_they_deserve_to_shine___This_modern_3D_Photography_Portfolio_Website_is_designed_to___Showcase_your_bes_jfhpqw.jpg",
  },
];

// Blog Posts Data focusing on How We Work & Future Vision for Cameras & Accessories
const CAMERA_BLOG_POSTS = [
  {
    id: "blog-01",
    category: "Optics Engineering",
    title: "How We Engineer Military-Grade WebCameras and Thermal Lenses",
    date: "August 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776000/conference_camera_kjb7n1.png",
    excerpt:
      "An inside look at our optical assembly pipeline—from anti-reflective glass coating and sensor calibration to encrypted digital signal processing.",
    content:
      "At GBLent Camera & Accessories Division, optical precision is paramount. Every camera unit undergoes multi-stage cleanroom assembly to prevent particulate distortion. We utilize custom-milled aerospace aluminum housings combined with advanced CMOS sensor arrays to deliver zero-latency 4K streams. Our firmware integrates onboard neural processors for automatic low-light enhancement, facial boundary privacy masking, and encrypted frame-by-frame transmission, ensuring absolute data security for government and institutional deployments.",
    highlights: [
      "Cleanroom optical assembly and glass coating",
      "Low-latency 4K CMOS sensor integration",
      "Onboard neural processing for encrypted video streams",
    ],
  },
  {
    id: "blog-02",
    category: "Future Vision & Strategy",
    title:
      "The Vision 2030 Roadmap: AI-Powered Edge Optics and Smart Peripherals",
    date: "July 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776361/Smart_Video_Conferencing_Solutions_for_Better_Collaboration_tqw1mn.jpg",
    excerpt:
      "Exploring our strategic trajectory toward decentralized computer vision, ultra-compact sensory accessories, and automated optical tracking.",
    content:
      "Our Vision 2030 initiative for optical hardware focuses on decentralized edge computing. By embedding advanced AI accelerators directly into webcam hardware peripherals, future devices will execute autonomous object tracking, intrusion detection, and biometric verification locally without transmitting raw video feeds to external servers. Alongside this, our accessory ecosystem is expanding to include modular magnetic mounts, solar-assisted power modules, and fiber-optic relay cables designed for extreme outdoor installations.",
    highlights: [
      "Decentralized edge-AI computer vision processing",
      "Zero-server-dependency local biometric encryption",
      "Ruggedized solar-assisted outdoor mounting peripherals",
    ],
  },
  {
    id: "blog-03",
    category: "Field Operations & Testing",
    title:
      "Field Stress Testing: Hardware Reliability Under Extreme Environments",
    date: "June 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776366/3D_Photography_Website_Design____Introducing_My_3D_Photography_Website_Design__Your_photos_deserve_more_than_just_storage_they_deserve_to_shine___This_modern_3D_Photography_Portfolio_Website_is_designed_to___Showcase_your_bes_jfhpqw.jpg",
    excerpt:
      "Rigorous thermal chamber and vibration testing protocols ensuring our camera accessories withstand extreme industrial and maritime conditions.",
    content:
      "Optical hardware deployed in maritime borders or heavy industrial facilities must withstand severe environmental stress. Our engineering division subjects all camera casings and accessory mounts to thermal shock chambers ranging from -30°C to +75°C, high-pressure salt spray corrosion tests, and continuous vibration frequency trials. This ensures that every bracket, lens cap, and housing unit maintains structural integrity and weatherproofing over decades of continuous field operation.",
    highlights: [
      "Thermal shock chamber testing (-30°C to +75°C)",
      "Salt spray corrosion and IP68 waterproof validation",
      "High-frequency vibration stress resistance trials",
    ],
  },
];

export default function Camera() {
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
              WebCameras & Accessories Division
            </span>
            <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
              Precision Optics & Secure Hardware Peripherals.
            </h1>
            <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
              Explore our institutional-grade 4K webcams, thermal optical
              lenses, and ruggedized mounting accessories engineered for
              uncompromised performance and security.
            </p>
          </div>
          {/* Carousel Container */}
          <div className='relative w-full h-[420px] md:min-h-screen bg-neutral-950 overflow-hidden shadow-2xl rounded-3xl'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className='absolute inset-0 w-full h-full md:min-h-screen'
              >
                {/* Camera / Accessory Full Screen Image */}
                <Image
                  src={HERO_CAROUSEL_SLIDES[currentSlide].image}
                  alt={HERO_CAROUSEL_SLIDES[currentSlide].title}
                  fill
                  priority
                  sizes='100vw'
                  className=' object-fill w-full h-full z-0'
                />

                {/* Background Gradient Overlay for Readability */}
                <div className='absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent z-10' />

                {/* Slide Content Caption */}
                <div className='absolute bottom-10 left-8 md:left-14 right-8 md:right-14 z-20 flex flex-col gap-2 max-w-2xl'>
                  <span className='text-xs uppercase tracking-widest text-neutral-300 font-semibold'>
                    Featured Optical Unit 0{currentSlide + 1} / 0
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
              <ShieldCheck className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Encrypted Streams
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Hardware-level end-to-end video encryption safeguarding sensitive
              communications against interception.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <Sliders className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Modular Accessories
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Precision-milled mounts, armored cabling, and weather-sealed
              housings built for rigorous field deployment.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <CameraIcon className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Vision 2030 Roadmap
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Pioneering edge-AI neural processors directly integrated into
              peripheral camera hardware units.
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
              Camera & Accessories Journal.
            </h2>
          </div>

          <div className='flex flex-col'>
            {CAMERA_BLOG_POSTS.map((post, index) => (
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
                <div className='relative w-full h-[360px]  md:min-h-screen bg-neutral-950 rounded-3xl overflow-hidden flex items-center justify-center p-8 shadow-xl'>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes='(max-width: 768px) 100vw, 1200px'
                    className='object-fit w-full h-full'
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
