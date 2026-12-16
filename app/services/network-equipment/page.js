"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Network,
  ChevronLeft,
  ChevronRight,
  Router,
  Shield,
  Activity,
  Zap,
} from "lucide-react";

// Hero Carousel Dataset for Network Equipment & Infrastructure
const HERO_CAROUSEL_SLIDES = [
  {
    id: "slide-1",
    title: "Enterprise Core Switches & Routers",
    subtitle:
      "High-throughput routing platforms engineered for ultra-low latency backbone infrastructures.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782009/ChatGPT_Image_Aug_4_2026_12_32_20_AM_hpev3o.png", // Replace with your local folder path or backend image URL
  },
  {
    id: "slide-2",
    title: "Quantum-Resistant Firewall Gateways",
    subtitle:
      "Advanced perimeter defense systems providing impenetrable security against sophisticated cyber threats.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782094/ChatGPT_Image_Aug_4_2026_12_34_42_AM_mktxwb.png", // Replace with your local folder path or backend image URL
  },
  {
    id: "slide-3",
    title: "Industrial Fiber-Optic Transmission Nodes",
    subtitle:
      "Ruggedized optical switching gear built for critical telecommunication links and smart grids.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782184/ChatGPT_Image_Aug_4_2026_12_36_16_AM_rfymai.png", // Replace with your local folder path or backend image URL
  },
];

// Blog Posts Data focusing on Network Architecture & Future Vision for Network Equipment
const NETWORK_BLOG_POSTS = [
  {
    id: "blog-01",
    category: "Infrastructure Engineering",
    title:
      "Designing Multi-Gigabit Backbones: Low-Latency Switching Architecture",
    date: "August 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782009/ChatGPT_Image_Aug_4_2026_12_32_20_AM_hpev3o.png", // Replace with your local folder path or backend image URL
    excerpt:
      "A deep dive into our custom ASIC switching fabric, line-rate packet inspection, and redundant power architecture for data centers.",
    content:
      "At GBLent Network Equipment Division, network reliability is absolute. Every switch and router undergoes rigorous thermal stress and line-rate packet forwarding validation under saturated traffic loads. We integrate custom ASIC silicon pipelines that ensure deterministic microsecond latency, preventing packet drop during peak organizational workloads. Our modular power supplies and hot-swappable fan trays guarantee uninterrupted uptime for critical enterprise and governmental backbones.",
    highlights: [
      "Custom ASIC switching fabric for sub-microsecond latency",
      "Line-rate packet inspection and deep buffer management",
      "Redundant hot-swappable power and cooling modules",
    ],
  },
  {
    id: "blog-02",
    category: "Future Vision & Strategy",
    title:
      "The Vision 2030 Roadmap: Autonomous Self-Healing Networks and SD-WAN",
    date: "July 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782094/ChatGPT_Image_Aug_4_2026_12_34_42_AM_mktxwb.png", // Replace with your local folder path or backend image URL
    excerpt:
      "Exploring our strategic roadmap toward AI-driven traffic routing, autonomous anomaly detection, and quantum-safe cryptographic protocols.",
    content:
      "Our Vision 2030 network infrastructure framework focuses on autonomous, self-healing topologies. By integrating edge-AI telemetry analysis directly into core routing hardware, upcoming devices will dynamically reroute data packets around localized fiber cuts or cyber disruptions within milliseconds. Simultaneously, our hardware firmware is evolving to incorporate post-quantum cryptographic algorithms, future-proofing enterprise networks against emerging quantum computing decryption risks.",
    highlights: [
      "AI-driven autonomous traffic rerouting and self-healing",
      "Post-quantum cryptographic firmware integration",
      "Decentralized software-defined WAN (SD-WAN) orchestration",
    ],
  },
  {
    id: "blog-03",
    category: "Perimeter Security & Resilience",
    title:
      "Hardened Perimeters: Deploying Rugged Switches in Extreme Environments",
    date: "June 2026",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785782184/ChatGPT_Image_Aug_4_2026_12_36_16_AM_rfymai.png", // Replace with your local folder path or backend image URL
    excerpt:
      "Engineering fanless, IP67-rated industrial routers and switches capable of operating in severe weather and high-interference zones.",
    content:
      "Network nodes deployed across remote industrial sites or maritime installations face extreme thermal variations and electromagnetic interference. Our hardened network appliances feature fanless die-cast aluminum enclosures, optical isolation ports, and wide-range DC power inputs. Tested against heavy vibration, salt corrosion, and electrical surges, these units maintain seamless connectivity where standard commercial hardware fails.",
    highlights: [
      "IP67-rated fanless die-cast aluminum enclosures",
      "Optical isolation and surge protection up to 10kV",
      "Extended operating temperature range (-40°C to +85°C)",
    ],
  },
];

export default function NetworkEquipment() {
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
              Network Equipment & Infrastructure Division
            </span>
            <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
              Resilient Backbone Connectivity & Secure Routing.
            </h1>
            <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
              Discover our enterprise core switches, quantum-resistant firewall
              gateways, and ruggedized fiber-optic transmission hubs.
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
                {/* Network Full Screen Image */}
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
                    Featured Network Unit 0{currentSlide + 1} / 0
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
              <Router className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Ultra-Low Latency
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              High-performance ASIC switching architecture delivering
              deterministic packet forwarding.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <Shield className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Perimeter Defense
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Advanced firewall gateways protecting institutional infrastructure
              from malicious incursions.
            </p>
          </div>

          <div className='flex flex-col gap-3 p-6 bg-neutral-50 rounded-2xl border border-neutral-200/60'>
            <div className='w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center'>
              <Activity className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium text-neutral-900 tracking-tight'>
              Vision 2030 Routing
            </h3>
            <p className='text-xs text-neutral-600 leading-relaxed'>
              Pioneering self-healing topologies and post-quantum cryptographic
              security protocols.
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
              Network Equipment Journal.
            </h2>
          </div>

          <div className='flex flex-col'>
            {NETWORK_BLOG_POSTS.map((post, index) => (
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
                <div className='relative w-full h-[360px] md:min-h-screen bg-neutral-950 rounded-3xl overflow-hidden flex items-center justify-center p-8 shadow-xl'>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className='object-fill w-full h-full'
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
