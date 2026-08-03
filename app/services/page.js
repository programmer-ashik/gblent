"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { SERVICES_DATA } from "@/constans/data";

export default function ServicesPage({ initialServices = SERVICES_DATA }) {
  const [services, setServices] = useState(initialServices);
  const [loading, setLoading] = useState(false);

  // Simulated future API fetch hook structure
  useEffect(() => {
    async function fetchServicesFromApi() {
      setLoading(true);
      try {
        // Future API call simulation: const res = await fetch('/api/services');
        setTimeout(() => {
          setServices(initialServices);
          setLoading(false);
        }, 400);
      } catch (error) {
        console.error("Failed to load services:", error);
        setLoading(false);
      }
    }
    fetchServicesFromApi();
  }, [initialServices]);

  return (
    <div className='w-full bg-white text-neutral-900 pt-32 pb-28 overflow-hidden'>
      <div className='max-w-5xl mx-auto px-6 md:px-8 flex flex-col gap-24'>
        {/* Page Header */}
        <div className='flex flex-col items-center text-center max-w-3xl mx-auto gap-6'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200'>
            Core Capabilities & Offerings
          </span>
          <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 leading-tight'>
            Our Professional Services.
          </h1>
          <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
            Discover our comprehensive suite of advanced technical hardware,
            sovereign defense solutions, international trade logistics, and
            digital architecture.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className='flex items-center justify-center py-24'>
            <div className='w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin' />
          </div>
        ) : (
          /* Services Blog Journal Feed */
          <div className='flex flex-col gap-28'>
            {services.map((service, index) => {
              const IconComponent = service.icon || Layers;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className='flex flex-col gap-10 pb-24 border-b border-neutral-200/80 last:border-none last:pb-0'
                >
                  {/* Category Badge & Icon Header */}
                  <div className='flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-2.5'>
                      <div className='w-8 h-8 rounded-full bg-black text-white flex items-center justify-center'>
                        <IconComponent className='w-4 h-4' />
                      </div>
                      <span className='text-xs uppercase tracking-wider font-semibold bg-neutral-100 text-neutral-800 px-3.5 py-1.5 rounded-full border border-neutral-200'>
                        {service.category}
                      </span>
                    </div>
                    <span className='text-xs font-semibold text-neutral-400 uppercase tracking-wider'>
                      Service ID: {service.id}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h2 className='text-3xl md:text-4xl font-medium tracking-tight text-neutral-900 leading-snug'>
                    {service.title}
                  </h2>

                  {/* Featured Service Image Banner */}
                  <div className='relative w-full h-[360px] md:h-[440px] bg-neutral-950 rounded-3xl overflow-hidden flex items-center justify-center p-8 shadow-xl'>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className='object-contain p-12'
                    />
                  </div>

                  {/* Detailed Blog Body Grid */}
                  <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4'>
                    {/* Left Column: Full Description */}
                    <div className='lg:col-span-7 flex flex-col gap-6'>
                      <h3 className='text-xl font-medium text-neutral-900 tracking-tight'>
                        Service Overview & Scope
                      </h3>
                      <p className='text-neutral-600 text-sm md:text-base leading-relaxed'>
                        {service.fullDesc}
                      </p>
                      <div className='bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6 flex flex-col gap-2'>
                        <span className='text-xs font-semibold uppercase tracking-wider text-neutral-400'>
                          Executive Summary
                        </span>
                        <p className='text-sm text-neutral-700 italic leading-relaxed'>
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Key Deliverables & Learn More / Action */}
                    <div className='lg:col-span-5 flex flex-col gap-8 bg-neutral-50/60 border border-neutral-200/80 rounded-3xl p-8'>
                      <div className='flex flex-col gap-4'>
                        <h4 className='text-xs uppercase tracking-wider font-semibold text-neutral-400'>
                          Key Deliverables & Specifications
                        </h4>
                        <ul className='flex flex-col gap-3'>
                          {service.deliverables.map((item, idx) => (
                            <li
                              key={idx}
                              className='flex items-start gap-3 text-xs md:text-sm font-medium text-neutral-800'
                            >
                              <span className='w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-2' />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Learn More Action Button */}
                      <div className='pt-4 border-t border-neutral-200/80 flex items-center justify-between'>
                        <Link
                          href={`/services/${service.slug}`}
                          className='inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black hover:opacity-70 transition-opacity group'
                        >
                          <span>Explore Full Documentation</span>
                          <ArrowUpRight className='w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform' />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
