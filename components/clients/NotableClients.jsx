"use client";

import { motion } from "framer-motion";
import { Shield, Building, FlaskConical, Landmark } from "lucide-react";

const CATEGORY_ICONS = {
  "Defense & Security": Shield,
  "Government Organizations": Building,
  "Research & Strategic Institutions": FlaskConical,
  "Cultural & Public Institutions": Landmark,
};

export default function NotableClients({ clients }) {
  const categories = [...new Set(clients.map((c) => c.category))];

  return (
    <section id='clients' className='w-full py-28 bg-neutral-50'>
      <div className='max-w-7xl mx-auto px-6 md:px-8'>
        <div className='flex flex-col items-center text-center max-w-2xl mx-auto gap-4 mb-16'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-white px-3 py-1.5 rounded-full border border-neutral-200'>
            Notable Clients
          </span>
          <h2 className='text-3xl md:text-5xl font-medium tracking-tight text-neutral-900'>
            Trusted by National Institutions.
          </h2>
          <p className='text-neutral-500 text-sm md:text-base leading-relaxed'>
            Successfully delivered projects for government ministries, defense
            organizations, and strategic institutions across Bangladesh.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {categories.map((category, catIndex) => {
            const Icon = CATEGORY_ICONS[category] || Building;
            const categoryClients = clients.filter(
              (c) => c.category === category,
            );

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className='bg-white border border-neutral-200/80 rounded-2xl p-6 md:p-8'
              >
                <div className='flex items-center gap-3 mb-6'>
                  <div className='w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center'>
                    <Icon className='w-5 h-5 text-neutral-700' />
                  </div>
                  <h3 className='text-lg font-semibold text-neutral-900'>
                    {category}
                  </h3>
                </div>
                <ul className='flex flex-col gap-3'>
                  {categoryClients.map((client) => (
                    <li key={client.id} className='flex flex-col gap-1'>
                      <span className='text-sm font-medium text-neutral-800'>
                        {client.name}
                      </span>
                      {client.subItems?.length > 0 && (
                        <ul className='pl-4 flex flex-col gap-0.5'>
                          {client.subItems.map((sub) => (
                            <li
                              key={sub}
                              className='text-xs text-neutral-500 before:content-["–"] before:mr-1.5'
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
