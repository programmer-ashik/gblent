// components/OngoingProjects.jsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

// Standard dataset for ongoing projects featuring horizontal layout data
const ONGOING_PROJECTS_DATA = [
  {
    id: "medical-equipment",
    projectName: "Advanced Medical Equipment Supply & Integration",
    organization: "Bangladesh Coast Guard",
    description:
      "Leveraging over a decade of operational expertise in critical infrastructure procurement, our team is currently executing a comprehensive medical equipment deployment for the Bangladesh Coast Guard. This project focuses on upgrading emergency healthcare readiness, medical diagnostics, and field response capabilities with state-of-the-art medical hardware engineered for rigorous operational environments.",
    gallery: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775157/medicalequipment_vrjesn.png", // Replace with your image paths
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775157/medicalequipment_vrjesn.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775157/medicalequipment_vrjesn.png",
    ],
    reverse: false, // Image on the left side
  },
  {
    id: "digital-display-board",
    projectName: "High-Resolution Digital Display Command Boards",
    organization: "Bangladesh Coast Guard",
    description:
      "Building on our proven track record in high-performance digital architecture, we are deploying cutting-edge digital display command boards for the Bangladesh Coast Guard. Drawing from our rich technical integration experience, these enterprise-grade display systems ensure real-time visualization, secure tactical communication, and robust durability under continuous mission-critical usage.",
    gallery: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775162/digitaldispaly_gssslq.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775162/digitaldispaly_gssslq.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775162/digitaldispaly_gssslq.png",
    ],
    reverse: true, // Image on the right side (reversed)
  },
  {
    id: "drone-robotics",
    projectName: "Drone & Robotic Accessories Deployment",
    organization: "AWF Bangladesh Army",
    description:
      "Combining our deep technical expertise in autonomous hardware and aerial systems, we are provisioning specialized drone and robotic accessories for AWF Bangladesh Army. This initiative highlights our technical proficiency in advanced hardware support, enhancing operational reconnaissance, tactical training efficiency, and modern field capabilities.",
    gallery: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775167/droneandroboics_jq6zya.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775167/droneandroboics_jq6zya.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775167/droneandroboics_jq6zya.png",
    ],
    reverse: false, // Image on the left side
  },
  {
    id: "network-equipment",
    projectName: "Secure Enterprise Network Equipment Infrastructure",
    organization: "Prime Minister's Office (PMO)",
    description:
      "Drawing upon extensive experience in high-security digital platforms and scalable system architecture, our team is deploying mission-critical network equipment infrastructure for the Prime Minister's Office (PMO). This high-profile project underscores our absolute reliability, precision engineering standards, and commitment to delivering secure, lightning-fast connectivity for state operations.",
    gallery: [
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775156/network_uvcmvc.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775156/network_uvcmvc.png",
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775156/network_uvcmvc.png",
    ],
    reverse: true, // Image on the right side (reversed)
  },
];

export default function OngoingProjects({ projects = ONGOING_PROJECTS_DATA }) {
  const [activeModal, setActiveModal] = useState(null); // stores active project object
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openModal = (project) => {
    setActiveModal(project);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (!activeModal) return;
    setCurrentImageIndex((prev) => (prev + 1) % activeModal.gallery.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (!activeModal) return;
    setCurrentImageIndex((prev) =>
      prev === 0 ? activeModal.gallery.length - 1 : prev - 1,
    );
  };

  return (
    <section className='w-full py-28 bg-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-20'>
        {/* Section Heading */}
        <div className='flex flex-col items-center text-center max-w-2xl mx-auto gap-4'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3 py-1.5 rounded-full border border-neutral-200'>
            Active Initiatives
          </span>
          <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
            Ongoing Projects.
          </h2>
          <p className='text-neutral-500 text-sm md:text-base leading-relaxed'>
            Delivering trusted hardware solutions, advanced technological
            systems, and secure infrastructure to premier governmental and
            defense institutions.
          </p>
        </div>

        {/* Alternating Horizontal Layout Rows */}
        <div className='flex flex-col gap-24 lg:gap-32'>
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                project.reverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image / Thumbnail Preview Box */}
              <div className='w-full lg:w-1/2 relative'>
                <div
                  onClick={() => openModal(project)}
                  className='group relative w-full h-[320px] md:h-[400px] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-sm cursor-pointer'
                >
                  <Image
                    src={project.gallery[0]}
                    alt={project.projectName}
                    fill
                    className='object-cover object-center group-hover:scale-105 transition-transform duration-700'
                  />
                  {/* Subtle dark gradient overlay on hover */}
                  <div className='absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors' />

                  {/* Gallery Count & View Badge */}
                  <div className='absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-medium px-3.5 py-2 rounded-full border border-white/20 flex items-center gap-2'>
                    <span>{project.gallery.length} Photos Gallery</span>
                    <ArrowUpRight className='w-3.5 h-3.5' />
                  </div>
                </div>
              </div>

              {/* Content Details Container */}
              <div className='w-full lg:w-1/2 flex flex-col items-start gap-6'>
                {/* Organization Tag */}
                <div className='inline-flex items-center gap-2 text-xs text-neutral-500 font-semibold uppercase tracking-wider bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200'>
                  <Building2 className='w-3.5 h-3.5 text-neutral-700' />
                  <span>{project.organization}</span>
                </div>

                {/* Project Title */}
                <h3 className='text-2xl md:text-3xl font-medium tracking-tight text-neutral-900 leading-tight'>
                  {project.projectName}
                </h3>

                {/* Experience & Project Description */}
                <p className='text-neutral-600 text-base md:text-lg leading-relaxed font-normal'>
                  {project.description}
                </p>

                {/* Gallery Open Trigger Button */}
                <div className='pt-2'>
                  <button
                    onClick={() => openModal(project)}
                    className='inline-flex items-center gap-2 bg-black text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-neutral-800 transition-all shadow-md group cursor-pointer'
                  >
                    View Project Gallery
                    <ArrowUpRight className='w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Gallery Lightbox Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className='fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8'
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]'
            >
              {/* Modal Header */}
              <div className='flex items-center justify-between px-6 py-4 border-b border-neutral-200'>
                <div>
                  <span className='text-xs uppercase tracking-wider text-neutral-400 font-semibold block'>
                    {activeModal.organization}
                  </span>
                  <h3 className='text-lg md:text-xl font-medium text-neutral-900'>
                    {activeModal.projectName}
                  </h3>
                </div>
                <button
                  onClick={closeModal}
                  className='w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition-colors cursor-pointer'
                  aria-label='Close modal'
                >
                  <X className='w-5 h-5' />
                </button>
              </div>

              {/* Main Image Slider View */}
              <div className='relative w-full h-[320px] md:h-[450px] bg-neutral-950 flex items-center justify-center'>
                <Image
                  src={activeModal.gallery[currentImageIndex]}
                  alt={`${activeModal.projectName} preview ${currentImageIndex + 1}`}
                  fill
                  className='object-contain'
                />

                {/* Left/Right Carousel Switchers */}
                {activeModal.gallery.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      aria-label='Previous image'
                      className='absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer'
                    >
                      <ChevronLeft className='w-5 h-5' />
                    </button>
                    <button
                      onClick={nextImage}
                      aria-label='Next image'
                      className='absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer'
                    >
                      <ChevronRight className='w-5 h-5' />
                    </button>

                    <div className='absolute bottom-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs border border-white/20'>
                      {currentImageIndex + 1} / {activeModal.gallery.length}
                    </div>
                  </>
                )}
              </div>

              {/* Modal Description & Thumbnails Bottom Panel */}
              <div className='p-6 flex flex-col gap-6 overflow-y-auto'>
                <p className='text-neutral-600 text-sm md:text-base leading-relaxed'>
                  {activeModal.description}
                </p>

                {/* Thumbnail Previews Selector */}
                <div className='flex items-center gap-3 overflow-x-auto pb-2'>
                  {activeModal.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                        currentImageIndex === idx
                          ? "border-black scale-105"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        fill
                        className='object-cover'
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
