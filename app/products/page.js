"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radio,
  Cloud,
  Network,
  Video,
  Plane,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Products Showcase Dataset with 3 specific gallery photos per product (non-wide banner type)
const PRODUCTS_DATA = [
  {
    id: "prod-01",
    category: "Aerial & Autonomous Systems",
    name: "RC Drone & Precision Telemetry Accessories",
    tagline:
      "Ruggedized frames, long-range RF links, and stabilization modules built for professional aerial operations.",
    description:
      "Engineered for heavy-duty flight endurance and precise remote telemetry. Our drone accessory line includes custom carbon-fiber chassis components, encrypted frequency hoppers, and redundant power distribution boards designed for commercial surveying and security patrols.",
    features: [
      "Encrypted long-range RF telemetry links",
      "Modular carbon-fiber structural accessories",
      "Redundant low-latency flight controllers",
    ],
    badge: "Aerospace Tech",
    linkText: "Explore GBL RC Drone",
    link: "https://gblrcdrone.com",
    external: true,
    photos: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775167/droneandroboics_jq6zya.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785785012/ChatGPT_Image_Aug_4_2026_01_23_07_AM_yuvoxz.png",
    ],
  },
  {
    id: "prod-02",
    category: "Enterprise Cloud Suites",
    name: "SaaS Cloud Platforms & Business Management",
    tagline:
      "Integrated institutional suites powering sports management, education administration, and supply chain inventory.",
    description:
      "A comprehensive ecosystem of cloud-hosted SaaS platforms designed to automate complex organizational workflows. Includes Crickflow for live tournament orchestration, Eduportal for academic administration, and Enterprise IMS for multi-warehouse stock control.",
    features: [
      "Crickflow: Real-time ball-by-ball sports tournament scoring",
      "Eduportal: Centralized institution & student management suite",
      "Inventory IMS: Multi-warehouse stock tracking & ledger analytics",
    ],
    badge: "Cloud Ecosystem",
    linkText: "Access SaaS Platforms",
    link: "https://app.cricflow.innovexasolution.com/",
    external: true,
    photos: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776361/Smart_Video_Conferencing_Solutions_for_Better_Collaboration_tqw1mn.jpg",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776000/conference_camera_kjb7n1.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776366/3D_Photography_Website_Design____Introducing_My_3D_Photography_Website_Design__Your_photos_deserve_more_than_just_storage_they_deserve_to_shine___This_modern_3D_Photography_Portfolio_Website_is_designed_to___Showcase_your_bes_jfhpqw.jpg",
    ],
  },
  {
    id: "prod-03",
    category: "Secure Telecommunications",
    name: "Network Accessories & Infrastructure",
    tagline:
      "High-throughput enterprise routers, fiber distribution modules, and secure switching peripherals.",
    description:
      "Building the physical backbone of modern institutional connectivity. Our network accessory line delivers military-grade signal switching, surge-protected fiber transceivers, and high-density distribution nodes optimized for zero packet loss under heavy load.",
    features: [
      "High-throughput enterprise switching units",
      "Surge-protected industrial fiber optic transceivers",
      "Modular rack-mounted cabling and distribution hubs",
    ],
    badge: "Network Infrastructure",
    linkText: "Inquire Network Hardware",
    link: "mailto:contact@innovexasolution.com",
    external: false,
    photos: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776366/3D_Photography_Website_Design____Introducing_My_3D_Photography_Website_Design__Your_photos_deserve_more_than_just_storage_they_deserve_to_shine___This_modern_3D_Photography_Portfolio_Website_is_designed_to___Showcase_your_bes_jfhpqw.jpg",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776000/conference_camera_kjb7n1.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776361/Smart_Video_Conferencing_Solutions_for_Better_Collaboration_tqw1mn.jpg",
    ],
  },
  {
    id: "prod-04",
    category: "Visual Collaboration",
    name: "Video Conferencing Systems & Optics",
    tagline:
      "Ultra-HD 4K PTZ cameras, beamforming microphone arrays, and encrypted meeting terminals.",
    description:
      "Transforming boardrooms and governmental headquarters into crystal-clear communication hubs. Our video conference hardware integrates high-sensitivity CMOS sensors, adaptive acoustic echo cancellation, and hardware-level video stream encryption.",
    features: [
      "Zero-latency 4K PTZ optical camera modules",
      "Adaptive beamforming array microphones",
      "Hardware-level end-to-end encrypted video transmission",
    ],
    badge: "Visual Tech",
    linkText: "Explore GBL Meet",
    link: "https://gblmeet.com",
    external: true,
    photos: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776000/conference_camera_kjb7n1.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776366/3D_Photography_Website_Design____Introducing_My_3D_Photography_Website_Design__Your_photos_deserve_more_than_just_storage_they_deserve_to_shine___This_modern_3D_Photography_Portfolio_Website_is_designed_to___Showcase_your_bes_jfhpqw.jpg",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785776361/Smart_Video_Conferencing_Solutions_for_Better_Collaboration_tqw1mn.jpg",
    ],
  },
];

function ProductCard({ product, index }) {
  const [activePhoto, setActivePhoto] = useState(0);

  const nextPhoto = () => {
    setActivePhoto((prev) => (prev + 1) % product.photos.length);
  };

  const prevPhoto = () => {
    setActivePhoto(
      (prev) => (prev - 1 + product.photos.length) % product.photos.length,
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className='grid grid-cols-1 lg:grid-cols-12 gap-10 pb-24 border-b border-neutral-200/80 last:border-none items-center'
    >
      {/* Left Column: Gallery View (3 Photos, Card/Box Style instead of Wide Banner) */}
      <div className='lg:col-span-6 flex flex-col gap-4'>
        {/* Main Active Gallery Frame */}
        <div className='relative w-full h-[320px] md:h-[400px] bg-neutral-100 rounded-3xl overflow-hidden shadow-md border border-neutral-200'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={activePhoto}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              className='absolute inset-0 w-full h-full'
            >
              <Image
                src={product.photos[activePhoto]}
                alt={`${product.name} preview ${activePhoto + 1}`}
                fill
                sizes='(max-width: 768px) 100vw, 600px'
                className='object-fite w-full h-full'
              />
            </motion.div>
          </AnimatePresence>

          {/* Floating Controls Inside Image Frame */}
          <div className='absolute bottom-4 right-4 z-10 flex items-center gap-2'>
            <button
              onClick={prevPhoto}
              aria-label='Previous photo'
              className='w-9 h-9 rounded-full bg-white/80 hover:bg-white text-neutral-900 border border-neutral-200 flex items-center justify-center transition-all shadow-sm backdrop-blur-sm'
            >
              <ChevronLeft className='w-4 h-4' />
            </button>
            <button
              onClick={nextPhoto}
              aria-label='Next photo'
              className='w-9 h-9 rounded-full bg-white/80 hover:bg-white text-neutral-900 border border-neutral-200 flex items-center justify-center transition-all shadow-sm backdrop-blur-sm'
            >
              <ChevronRight className='w-4 h-4' />
            </button>
          </div>

          <div className='absolute top-4 left-4 z-10'>
            <span className='text-[10px] uppercase tracking-widest font-mono bg-neutral-900/80 text-white px-3 py-1 rounded-full backdrop-blur-sm'>
              Gallery 0{activePhoto + 1} / 0{product.photos.length}
            </span>
          </div>
        </div>

        {/* Thumbnail Selector Grid (3 Thumbnails) */}
        <div className='grid grid-cols-3 gap-3'>
          {product.photos.map((photoUrl, photoIdx) => (
            <button
              key={photoIdx}
              onClick={() => setActivePhoto(photoIdx)}
              className={`relative h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                activePhoto === photoIdx
                  ? "border-indigo-600 ring-2 ring-indigo-600/20 scale-[1.02]"
                  : "border-neutral-200 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={photoUrl}
                alt={`${product.name} thumb ${photoIdx + 1}`}
                fill
                sizes='200px'
                className='object-fite w-full h-full'
              />
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Title, Details & Specifications */}
      <div className='lg:col-span-6 flex flex-col gap-6'>
        <div className='flex items-center gap-3'>
          <span className='text-xs uppercase tracking-widest font-mono px-3.5 py-1.5 rounded-full bg-neutral-100 text-indigo-600 border border-neutral-200 font-semibold'>
            {product.badge}
          </span>
          <span className='text-xs text-neutral-400 font-mono'>
            Series 0{index + 1}
          </span>
        </div>

        <h2 className='text-3xl md:text-4xl font-light tracking-tight text-neutral-900 leading-snug'>
          {product.name}
        </h2>

        <p className='text-indigo-600 font-medium text-sm md:text-base leading-relaxed'>
          {product.tagline}
        </p>

        <p className='text-neutral-600 text-sm md:text-base font-light leading-relaxed'>
          {product.description}
        </p>

        <div className='bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6 flex flex-col gap-4 shadow-xs'>
          <span className='text-xs uppercase tracking-widest font-mono text-neutral-400'>
            Core Architecture & Capabilities
          </span>

          <ul className='flex flex-col gap-3'>
            {product.features.map((feature, idx) => (
              <li
                key={idx}
                className='flex items-start gap-3 text-xs md:text-sm font-light text-neutral-800'
              >
                <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0 mt-2' />
                <span className='leading-relaxed'>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className='pt-2'>
          <a
            href={product.link}
            target={product.external ? "_blank" : "_self"}
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-neutral-900 hover:bg-indigo-600 text-white font-medium text-sm transition-all shadow-lg group'
          >
            <span>{product.linkText}</span>
            <ExternalLink className='w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  return (
    <div className='w-full pt-28 pb-32 bg-white text-neutral-900 overflow-hidden selection:bg-indigo-600 selection:text-white'>
      <div className='w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-28'>
        {/* HERO HEADER SECTION */}
        <div className='flex flex-col items-center text-center max-w-4xl mx-auto gap-6 pt-10'>
          <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs uppercase tracking-widest text-indigo-600 font-semibold'>
            <Layers className='w-3.5 h-3.5' />
            <span>Institutional Product Ecosystem</span>
          </div>

          <h1 className='text-4xl md:text-7xl font-light tracking-tight text-neutral-900 leading-[1.1]'>
            Precision Hardware &{" "}
            <span className='font-normal text-indigo-600 italic'>
              SaaS Solutions.
            </span>
          </h1>

          <p className='text-neutral-600 text-base md:text-xl font-light leading-relaxed max-w-2xl'>
            An exclusive showcase featuring multi-angle visual galleries,
            technical architectures, and direct system access routes.
          </p>
        </div>

        {/* OVERVIEW HIGHLIGHT STRIP */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-neutral-200/80 py-8 text-center'>
          <div className='flex flex-col gap-1 px-4 border-r border-neutral-200 last:border-none'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-mono'>
              01 / Drones
            </span>
            <span className='text-sm font-medium text-neutral-900'>
              Telemetry & Accessories
            </span>
          </div>
          <div className='flex flex-col gap-1 px-4 border-r border-neutral-200 last:border-none'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-mono'>
              02 / Cloud
            </span>
            <span className='text-sm font-medium text-neutral-900'>
              SaaS Management Suites
            </span>
          </div>
          <div className='flex flex-col gap-1 px-4 border-r border-neutral-200 last:border-none'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-mono'>
              03 / Network
            </span>
            <span className='text-sm font-medium text-neutral-900'>
              Secure Switching Hubs
            </span>
          </div>
          <div className='flex flex-col gap-1 px-4'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-mono'>
              04 / Vision
            </span>
            <span className='text-sm font-medium text-neutral-900'>
              4K Video Conferencing
            </span>
          </div>
        </div>

        {/* PRODUCTS SHOWCASE WITH 3-PHOTO GALLERY VIEW */}
        <div className='flex flex-col gap-16'>
          {PRODUCTS_DATA.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* FUTURE BACKEND INTEGRATION NOTE BANNER */}
        <div className='relative rounded-3xl bg-neutral-900 text-white p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden'>
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.15),transparent_60%)]' />

          <div className='flex flex-col gap-3 max-w-xl z-10'>
            <span className='text-xs uppercase tracking-widest font-mono text-indigo-400'>
              Backend Architecture Note
            </span>
            <h3 className='text-2xl md:text-3xl font-light tracking-tight text-white'>
              Ready for Future Scalability.
            </h3>
            <p className='text-neutral-300 text-sm font-light leading-relaxed'>
              This product showcase is fully prepared for upcoming backend
              database synchronization, allowing dynamic gallery updates,
              specification syncing, and multi-tenant authentication
              integration.
            </p>
          </div>

          <a
            href='mailto:contact@innovexasolution.com'
            className='inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg shrink-0 z-10'
          >
            <span>Contact Engineering Team</span>
            <ArrowRight className='w-4 h-4' />
          </a>
        </div>
      </div>
    </div>
  );
}
