"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function OurServices({ services = [] }) {
  const featured = services.slice(0, 6);

  return (
    <section className='w-full py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-6 md:px-8'>
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6'>
          <div className='flex flex-col gap-3 max-w-xl'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Core Services
            </span>
            <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
              Integrated Technology Solutions.
            </h2>
          </div>
          <p className='text-neutral-500 text-sm md:text-base max-w-md leading-relaxed'>
            Comprehensive AV, sound engineering, lighting, security, communication,
            and automation solutions for government, defense, and commercial sectors.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {featured.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className='group flex flex-col justify-between bg-neutral-50 border border-neutral-200/80 rounded-2xl overflow-hidden p-6 hover:border-neutral-400 transition-all duration-300'
            >
              <div className='flex flex-col gap-6'>
                <div className='relative w-full h-48 rounded-xl overflow-hidden bg-neutral-200'>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className='object-cover group-hover:scale-105 transition-transform duration-500'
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

              <div className='pt-6'>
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

        <div className='mt-12 text-center'>
          <Link
            href='/services'
            className='inline-flex items-center gap-2 bg-black text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-neutral-800 transition-all'
          >
            View All Services
            <ArrowRight className='w-3.5 h-3.5' />
          </Link>
        </div>
      </div>
    </section>
  );
}
