"use client";

import { motion } from "framer-motion";
import { Monitor } from "lucide-react";

export default function LedProjects({ projects }) {
  const totalDisplays = projects.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <section className='w-full py-28 bg-white'>
      <div className='max-w-7xl mx-auto px-6 md:px-8'>
        <div className='flex flex-col items-center text-center max-w-2xl mx-auto gap-4 mb-16'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3 py-1.5 rounded-full border border-neutral-200'>
            LED Display Portfolio
          </span>
          <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
            Major Completed LED Projects.
          </h2>
          <p className='text-neutral-500 text-sm md:text-base leading-relaxed'>
            {totalDisplays}+ LED displays deployed across defense, government,
            and commercial organizations nationwide.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='overflow-x-auto rounded-2xl border border-neutral-200/80'
        >
          <table className='w-full text-left'>
            <thead>
              <tr className='bg-neutral-50 border-b border-neutral-200'>
                <th className='px-6 py-4 text-xs uppercase tracking-wider text-neutral-500 font-semibold'>
                  Authority
                </th>
                <th className='px-6 py-4 text-xs uppercase tracking-wider text-neutral-500 font-semibold'>
                  Display Type
                </th>
                <th className='px-6 py-4 text-xs uppercase tracking-wider text-neutral-500 font-semibold text-center'>
                  Quantity
                </th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => (
                <tr
                  key={index}
                  className='border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors'
                >
                  <td className='px-6 py-4'>
                    <div className='flex items-center gap-3'>
                      <Monitor className='w-4 h-4 text-neutral-400 shrink-0' />
                      <span className='text-sm text-neutral-800'>
                        {project.authority}
                      </span>
                    </div>
                  </td>
                  <td className='px-6 py-4 text-sm text-neutral-600'>
                    {project.type}
                  </td>
                  <td className='px-6 py-4 text-center'>
                    <span className='inline-flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 text-sm font-semibold text-neutral-800'>
                      {project.quantity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
