// components/Footer.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe, ChevronDown, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className='w-full bg-[#111111] text-white pt-20 pb-12 border-t border-neutral-800'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-16'>
        {/* Top Newsletter & Brand Section */}
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center pb-16 border-b border-neutral-800 gap-10'>
          <div className='flex flex-col gap-3 max-w-xl'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Stay Connected
            </span>
            <h3 className='text-2xl md:text-4xl font-medium tracking-tight text-white'>
              Experience GBLent Innovation.
            </h3>
            <p className='text-neutral-400 text-sm md:text-base'>
              Subscribe to receive updates on our global jute exports, robotics
              education initiatives, and enterprise hardware solutions.
            </p>
          </div>

          {/* Newsletter Input Form */}
          <form
            onSubmit={handleSubscribe}
            className='w-full lg:w-auto flex flex-col sm:flex-row gap-3'
          >
            <div className='relative'>
              <input
                type='email'
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='Enter your email address'
                className='w-full sm:w-80 bg-neutral-900 border border-neutral-700 rounded-full px-5 py-3.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors'
              />
            </div>
            <button
              type='submit'
              className='inline-flex items-center justify-center gap-2 bg-white text-black font-semibold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full hover:bg-neutral-200 transition-all shadow-md shrink-0 cursor-pointer'
            >
              {subscribed ? (
                <>
                  <span>Subscribed</span>
                  <Check className='w-4 h-4 text-emerald-600' />
                </>
              ) : (
                <>
                  <span>Sign Up</span>
                  <ArrowRight className='w-4 h-4' />
                </>
              )}
            </button>
          </form>
        </div>

        {/* BMW-Style Multi-Column Navigation Links */}
        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b border-neutral-800'>
          {/* Column 1: Quick Links */}
          <div className='flex flex-col gap-4'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Quick Links
            </h4>
            <ul className='flex flex-col gap-3 text-sm text-neutral-300'>
              <li>
                <Link
                  href='/about'
                  className='hover:text-white transition-colors'
                >
                  Our Company
                </Link>
              </li>
              <li>
                <Link
                  href='/vision'
                  className='hover:text-white transition-colors'
                >
                  Vision & Mission
                </Link>
              </li>
              <li>
                <Link
                  href='/ongoing-projects'
                  className='hover:text-white transition-colors'
                >
                  Ongoing Projects
                </Link>
              </li>
              <li>
                <Link
                  href='/team'
                  className='hover:text-white transition-colors'
                >
                  Executive Team
                </Link>
              </li>
              <li>
                <Link
                  href='/careers'
                  className='hover:text-white transition-colors'
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Divisions & Export */}
          <div className='flex flex-col gap-4'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Divisions & Trade
            </h4>
            <ul className='flex flex-col gap-3 text-sm text-neutral-300'>
              <li>
                <Link
                  href='https://gbljute.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='hover:text-white transition-colors'
                >
                  GBL Jute (Spain & Gulf)
                </Link>
              </li>
              <li>
                <Link
                  href='/robotics'
                  className='hover:text-white transition-colors'
                >
                  Child Robotics Institution
                </Link>
              </li>
              <li>
                <Link
                  href='/hardware'
                  className='hover:text-white transition-colors'
                >
                  Drone & Hardware Systems
                </Link>
              </li>
              <li>
                <Link
                  href='/digital'
                  className='hover:text-white transition-colors'
                >
                  Digital Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Institutional Clients */}
          <div className='flex flex-col gap-4'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Key Institutions
            </h4>
            <ul className='flex flex-col gap-3 text-sm text-neutral-300'>
              <li>
                <span className='text-neutral-400'>Bangladesh Coast Guard</span>
              </li>
              <li>
                <span className='text-neutral-400'>AWF Bangladesh Army</span>
              </li>
              <li>
                <span className='text-neutral-400'>
                  {`    Prime Minister's Office (PMO)`}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className='flex flex-col gap-4'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Direct Contact
            </h4>
            <ul className='flex flex-col gap-3 text-sm text-neutral-300'>
              <li>
                <a
                  href='mailto:nahid@gblent.com'
                  className='hover:text-white transition-colors break-all'
                >
                  nahid@gblent.com
                </a>
              </li>
              <li>
                <a
                  href='tel:01932220222'
                  className='hover:text-white transition-colors'
                >
                  01932220222
                </a>
              </li>
              <li>
                <Link
                  href='/contact'
                  className='hover:text-white transition-colors font-medium underline underline-offset-4 pt-1 inline-block'
                >
                  Visit Contact Page
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Region Selector (BMW Inspired) */}
          <div className='flex flex-col gap-4 col-span-2 lg:col-span-1'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Global Network
            </h4>
            <div className='flex flex-col gap-3'>
              <button
                type='button'
                className='w-full flex items-center justify-between bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-neutral-300 hover:border-white transition-colors cursor-pointer'
              >
                <div className='flex items-center gap-2'>
                  <Globe className='w-4 h-4 text-neutral-400' />
                  <span>Bangladesh / Global</span>
                </div>
                <ChevronDown className='w-4 h-4 text-neutral-400' />
              </button>
              <span className='text-[11px] text-neutral-500 leading-relaxed'>
                Operating across Dhaka, Spain, and Gulf regional markets.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className='flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-500'>
          <div className='flex items-center gap-6'>
            <span>© GBLent & GBLjute 2026. All Rights Reserved.</span>
          </div>

          <div className='flex flex-wrap items-center gap-6'>
            <Link
              href='/privacy'
              className='hover:text-neutral-300 transition-colors'
            >
              Privacy Policy
            </Link>
            <Link
              href='/terms'
              className='hover:text-neutral-300 transition-colors'
            >
              Terms of Trade
            </Link>
            <Link
              href='/cookies'
              className='hover:text-neutral-300 transition-colors'
            >
              Cookie Settings
            </Link>
            <Link
              href='/legal'
              className='hover:text-neutral-300 transition-colors'
            >
              Legal Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
