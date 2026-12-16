"use client";

import { motion } from "framer-motion";
import { Calendar, Users, TrendingUp, Award } from "lucide-react";

export default function CompanyStats({ company }) {
  const stats = [
    {
      icon: Calendar,
      label: "Established",
      value: company.established,
    },
    {
      icon: Users,
      label: "Employees",
      value: company.employees,
    },
    {
      icon: TrendingUp,
      label: "Annual Turnover",
      value: company.turnover,
    },
    {
      icon: Award,
      label: "Trade License",
      value: company.tradeLicense,
    },
  ];

  return (
    <section className='w-full py-16 bg-neutral-950 text-white'>
      <div className='max-w-7xl mx-auto px-6 md:px-8'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className='flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10'
            >
              <stat.icon className='w-6 h-6 text-neutral-400' />
              <span className='text-xs uppercase tracking-wider text-neutral-400 font-semibold'>
                {stat.label}
              </span>
              <span className='text-xl md:text-xl font-semibold tracking-tight'>
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
