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
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-8'>
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center pb-16 border-b border-neutral-800 gap-10'>
          <div className='flex flex-col gap-3 max-w-xl'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Stay Connected
            </span>
            <h3 className='text-2xl md:text-4xl font-medium tracking-tight text-white'>
              Global Enterprise Innovation.
            </h3>
            <p className='text-neutral-400 text-sm md:text-base'>
              Subscribe for updates on AV solutions, LED display projects, and
              integrated technology deployments across Bangladesh.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className='w-full lg:w-auto flex flex-col sm:flex-row gap-3'
          >
            <input
              type='email'
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Enter your email address'
              className='w-full sm:w-80 bg-neutral-900 border border-neutral-700 rounded-full px-5 py-3.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors'
            />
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

        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-4 pb-16 border-b border-neutral-800'>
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
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href='/services'
                  className='hover:text-white transition-colors'
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href='/contact'
                  className='hover:text-white transition-colors'
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className='flex flex-col gap-4'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Core Services
            </h4>
            <ul className='flex flex-col gap-3 text-sm text-neutral-300'>
              <li>
                <Link
                  href='/services/conference-system'
                  className='hover:text-white transition-colors'
                >
                  Audio-Visual Systems
                </Link>
              </li>
              <li>
                <Link
                  href='/services/camera'
                  className='hover:text-white transition-colors'
                >
                  Security & Surveillance
                </Link>
              </li>
              <li>
                <Link
                  href='/services/network-equipment'
                  className='hover:text-white transition-colors'
                >
                  Communication Systems
                </Link>
              </li>
              <li>
                <Link
                  href='/services/software'
                  className='hover:text-white transition-colors'
                >
                  Industrial Automation
                </Link>
              </li>
            </ul>
          </div>

          <div className='flex flex-col gap-4'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Key Institutions
            </h4>
            <ul className='flex flex-col gap-3 text-sm text-neutral-300'>
              <li>
                <span className='text-neutral-400'>Bangladesh Army</span>
              </li>
              <li>
                <span className='text-neutral-400'>Bangladesh Coast Guard</span>
              </li>
              <li>
                <span className='text-neutral-400'>LGED</span>
              </li>
            </ul>
          </div>

          <div className='flex flex-col gap-4'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Direct Contact
            </h4>
            <ul className='flex flex-col gap-3 text-sm text-neutral-300'>
              <li>
                <a
                  href='mailto:globalenterprise.source@gmail.com'
                  className='hover:text-white transition-colors break-all'
                >
                  globalenterprise.source@gmail.com
                </a>
              </li>
              <li>
                <a
                  href='tel:+8801932220222'
                  className='hover:text-white transition-colors'
                >
                  +88 01932-220222
                </a>
              </li>
              <li className='text-neutral-400 text-xs leading-relaxed'>
                Plot No# B/49, Block No# E, Zakir Hossain Road, Mohammadpur,
                Dhaka-1207
              </li>
            </ul>
          </div>

          <div className='flex flex-col gap-4 col-span-2 lg:col-span-1'>
            <h4 className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Global Network
            </h4>
            <button
              type='button'
              className='w-full flex items-center justify-between bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-neutral-300 hover:border-white transition-colors cursor-pointer'
            >
              <div className='flex items-center gap-2'>
                <Globe className='w-4 h-4 text-neutral-400' />
                <span>Bangladesh</span>
              </div>
              <ChevronDown className='w-4 h-4 text-neutral-400' />
            </button>
            <span className='text-[11px] text-neutral-500 leading-relaxed'>
              Serving government, defense, and commercial sectors across
              Bangladesh since 2015.
            </span>
          </div>
        </div>

        <div className='flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-500'>
          <span>
            © Global Enterprise {new Date().getFullYear()}. All Rights Reserved.
            | TIN: 482714891031 | BIN: 002310978-0402
          </span>
          <div className='flex flex-wrap items-center gap-6'>
            <Link
              href='/about'
              className='hover:text-neutral-300 transition-colors'
            >
              About
            </Link>
            <Link
              href='/contact'
              className='hover:text-neutral-300 transition-colors'
            >
              Contact
            </Link>
            <Link
              href='/admin'
              className='hover:text-neutral-300 transition-colors'
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
