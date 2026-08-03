// components/Hero.jsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Standard dynamic slides dataset (Can be easily swapped with backend data later)
const HERO_SLIDES = [
  {
    id: 1,
    title: "European Minimalist Design & Digital Craft",
    subtitle: "Precision Engineering",
    description:
      "Crafting exceptional digital experiences and enterprise-grade hardware frameworks with timeless principles.",
    image: "/slide1.jpg", // Replace with your local folder path or backend image URL
    primaryCta: { text: "Explore Products", path: "/products" },
    secondaryCta: { text: "Discover More", path: "/about" },
  },
  {
    id: 2,
    title: "Advanced Robotic & Drone Ecosystems",
    subtitle: "Next-Gen Hardware",
    description:
      "Integrated autonomous systems engineered for high-performance enterprise and professional deployments.",
    image: "/slide2.jpg",
    primaryCta: { text: "View Systems", path: "/products/drones" },
    secondaryCta: { text: "Learn More", path: "/services" },
  },
  {
    id: 3,
    title: "Immersive Optical Scanning & Imagery",
    subtitle: "Enterprise Scanners",
    description:
      "Capture reality with ultra-high precision optics tailored for professional mapping and industrial analysis.",
    image: "/slide3.jpg",
    primaryCta: { text: "Discover Scanners", path: "/products/scanners" },
    secondaryCta: { text: "Contact Us", path: "/contact" },
  },
];

export default function Hero({ slides = HERO_SLIDES }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance carousel slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1,
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  return (
    <section className='relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-neutral-950'>
      {/* Background Image Carousel with Framer Motion Animation */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className='absolute inset-0 w-full h-full z-0'
        >
          <Image
            src={currentSlide.image}
            alt={currentSlide.title}
            fill
            priority
            className='object-cover object-center'
          />
          {/* Dark gradient overlay for text legibility under transparent navbar */}
          <div className='absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent' />
        </motion.div>
      </AnimatePresence>

      {/* Hero Content Container */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full pt-20'>
        <div className='max-w-2xl flex flex-col items-start gap-6'>
          {/* Subtitle Tag */}
          <motion.span
            key={`sub-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='text-xs uppercase tracking-widest text-neutral-300 font-semibold bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15'
          >
            {currentSlide.subtitle}
          </motion.span>

          {/* Main Title */}
          <motion.h1
            key={`title-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className='text-4xl md:text-6xl font-medium tracking-tight text-white leading-[1.1]'
          >
            {currentSlide.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            key={`desc-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className='text-base md:text-lg text-neutral-300 font-normal leading-relaxed max-w-xl'
          >
            {currentSlide.description}
          </motion.p>

          {/* Action Buttons (Products & Discover) */}
          <motion.div
            key={`btns-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className='flex flex-wrap items-center gap-4 pt-4'
          >
            <Link
              href={currentSlide.primaryCta.path}
              className='inline-flex items-center gap-2 bg-white text-black font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-neutral-200 transition-all shadow-lg'
            >
              {currentSlide.primaryCta.text}
              <ArrowRight className='w-4 h-4' />
            </Link>

            <Link
              href={currentSlide.secondaryCta.path}
              className='inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-white/20 transition-all'
            >
              {currentSlide.secondaryCta.text}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Navigation Controls: Dotted Indicators & Arrow Controls */}
      <div className='absolute bottom-10 left-0 right-0 z-20 max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between'>
        {/* Dotted Navigation */}
        <div className='flex items-center gap-3'>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Left/Right Slide Switcher Buttons */}
        <div className='hidden sm:flex items-center gap-2'>
          <button
            onClick={prevSlide}
            aria-label='Previous Slide'
            className='w-10 h-10 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors'
          >
            <ChevronLeft className='w-5 h-5' />
          </button>
          <button
            onClick={nextSlide}
            aria-label='Next Slide'
            className='w-10 h-10 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors'
          >
            <ChevronRight className='w-5 h-5' />
          </button>
        </div>
      </div>
    </section>
  );
}
