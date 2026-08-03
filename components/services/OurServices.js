"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Standard dataset for services (Ready to be mapped from backend data later)
const SERVICES_DATA = [
  {
    id: "drone-robotic",
    title: "Drone & Robotic Systems",
    category: "Autonomous Hardware",
    description:
      "Enterprise-grade autonomous hardware engineered for precision mapping, surveillance, and industrial automation.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785702444/droneandrobotics_rdpc5p.png", // Replace with local folder path or backend image URL
    path: "/services/drone-robotic",
  },
  {
    id: "optical-scanners",
    title: "Precision Optical Scanners",
    category: "Capture & Measurement",
    description:
      "Ultra-high-definition optical scanning devices built for accurate 3D spatial recording and digital twin modeling.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785703193/scanner_mult8r.png",
    path: "/services/optical-scanners",
  },
  {
    id: "digital-webcam",
    title: "Digital Webcam",
    category: "Software & Design",
    description:
      "Minimalist, high-performance digital platforms crafted with European design standards and scalable code architecture.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785703640/webcam_dfigpq.png",
    path: "/services/digital-webcam",
  },
];

export default function OurServices({ services = SERVICES_DATA }) {
  return (
    <section className='w-full py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-6 md:px-8'>
        {/* Section Header */}
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6'>
          <div className='flex flex-col gap-3 max-w-xl'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Our Divisions
            </span>
            <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
              Engineered for Excellence.
            </h2>
          </div>
          <p className='text-neutral-500 text-sm md:text-base max-w-md leading-relaxed'>
            Discover our comprehensive suite of advanced professional hardware
            and digital architectural services designed for modern enterprises.
          </p>
        </div>

        {/* Services Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className='group flex flex-col justify-between bg-neutral-50 border border-neutral-200/80 rounded-2xl overflow-hidden p-6 hover:border-neutral-400 transition-all duration-300'
            >
              {/* Top Meta & Image */}
              <div className='flex flex-col gap-6'>
                <div className='relative w-full h-[450px] rounded-xl overflow-hidden bg-neutral-200'>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className='object-fit group-hover:scale-105 transition-transform duration-500'
                  />
                </div>

                <div className='flex flex-col gap-2'>
                  <span className='text-xs uppercase tracking-wider text-neutral-400 font-semibold'>
                    {service.category}
                  </span>
                  <h3 className='text-xl font-medium tracking-tight text-neutral-900 group-hover:text-black transition-colors'>
                    {service.title}
                  </h3>
                  <p className='text-sm text-neutral-600 leading-relaxed font-normal'>
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Bottom Action Link */}
              <div className='pt-8'>
                <Link
                  href={service.path}
                  className='inline-flex items-center gap-2 text-xs font-semibold text-black uppercase tracking-wider group-hover:underline'
                >
                  Explore Service
                  <ArrowRight className='w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1' />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
