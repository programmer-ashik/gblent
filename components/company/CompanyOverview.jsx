"use client";

import { motion } from "framer-motion";
import { Building2, MapPin, Mail, Phone, Globe } from "lucide-react";

export default function CompanyOverview({ company }) {
  return (
    <section className='w-full py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-6 md:px-8'>
        <div className='flex flex-col lg:flex-row gap-16 items-start'>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='flex-1 flex flex-col gap-6'
          >
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Company Overview
            </span>
            <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900 leading-tight'>
              {company.name}
            </h2>
            <p className='text-neutral-600 text-base md:text-lg leading-relaxed'>
              {company.overview}
            </p>
            <p className='text-neutral-500 text-sm md:text-base leading-relaxed'>
              From corporate boardrooms and conference facilities to large-scale
              auditoriums, command-and-control centers, broadcast studios,
              museums, and mission-critical defense installations, Global
              Enterprise provides turnkey solutions that enhance communication,
              collaboration, security, and operational efficiency.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='w-full lg:w-[400px] flex flex-col gap-4'
          >
            <div className='bg-neutral-50 border border-neutral-200/80 rounded-2xl p-6 flex flex-col gap-5'>
              <div className='flex items-start gap-3'>
                <Building2 className='w-5 h-5 text-neutral-500 mt-0.5 shrink-0' />
                <div>
                  <span className='text-xs uppercase tracking-wider text-neutral-400 font-semibold'>
                    Corporate Office
                  </span>
                  <p className='text-sm text-neutral-700 mt-1 leading-relaxed'>
                    {company.corporateOffice}
                  </p>
                </div>
              </div>
              <div className='flex items-start gap-3'>
                <MapPin className='w-5 h-5 text-neutral-500 mt-0.5 shrink-0' />
                <div>
                  <span className='text-xs uppercase tracking-wider text-neutral-400 font-semibold'>
                    Registered Address
                  </span>
                  <p className='text-sm text-neutral-700 mt-1 leading-relaxed'>
                    {company.registeredAddress}
                  </p>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <Phone className='w-5 h-5 text-neutral-500 shrink-0' />
                <a
                  href={`tel:${company.phone.replace(/\s/g, "")}`}
                  className='text-sm text-neutral-700 hover:text-black transition-colors'
                >
                  {company.phone}
                </a>
              </div>
              <div className='flex items-center gap-3'>
                <Mail className='w-5 h-5 text-neutral-500 shrink-0' />
                <a
                  href={`mailto:${company.email}`}
                  className='text-sm text-neutral-700 hover:text-black transition-colors break-all'
                >
                  {company.email}
                </a>
              </div>
              <div className='flex items-center gap-3'>
                <Globe className='w-5 h-5 text-neutral-500 shrink-0' />
                <a
                  href={`https://${company.website}`}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-sm text-neutral-700 hover:text-black transition-colors'
                >
                  {company.website}
                </a>
              </div>
            </div>

            <div className='grid grid-cols-2 gap-3'>
              <div className='bg-neutral-50 border border-neutral-200/80 rounded-xl p-4'>
                <span className='text-xs text-neutral-400 font-semibold uppercase tracking-wider'>
                  TIN
                </span>
                <p className='text-sm font-medium text-neutral-800 mt-1'>
                  {company.tin}
                </p>
              </div>
              <div className='bg-neutral-50 border border-neutral-200/80 rounded-xl p-4'>
                <span className='text-xs text-neutral-400 font-semibold uppercase tracking-wider'>
                  BIN
                </span>
                <p className='text-sm font-medium text-neutral-800 mt-1'>
                  {company.bin}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
