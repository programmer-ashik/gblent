// app/contact/page.jsx (or components/ContactPage.jsx)
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

const CONTACT_EMAILS = [
  {
    role: "Chief Executive Officer (CEO)",
    email: "nahid@gblent.com",
    desc: "For strategic partnerships, executive inquiries, and high-level institutional relations.",
  },
  {
    role: "Accounts & Finance",
    email: "accounts@gblent.com",
    desc: "For billing, invoices, financial statements, and payment inquiries.",
  },
  {
    role: "Administration",
    email: "admin@gblent.com",
    desc: "For general company administration, documentation, and official correspondence.",
  },
  {
    role: "Technical Support",
    email: "technical@gblent.com",
    desc: "For hardware assistance, software architecture support, and technical queries.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <div className='w-full bg-white text-neutral-900 pt-32 pb-24'>
      <div className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-20'>
        {/* Page Header */}
        <div className='flex flex-col items-center text-center max-w-2xl mx-auto gap-4'>
          <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold bg-neutral-100 px-3.5 py-1.5 rounded-full border border-neutral-200'>
            Get in Touch
          </span>
          <h1 className='text-4xl md:text-6xl font-medium tracking-tight text-neutral-900'>
            Contact Our Team.
          </h1>
          <p className='text-neutral-500 text-sm md:text-base leading-relaxed'>
            Reach out directly to our specialized departmental contacts or send
            us a message through our secure portal.
          </p>
        </div>

        {/* Contact Details & Info Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {/* Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='flex flex-col gap-4 bg-neutral-50 border border-neutral-200/80 rounded-2xl p-8'
          >
            <div className='w-10 h-10 rounded-full bg-black text-white flex items-center justify-center'>
              <MapPin className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium tracking-tight text-neutral-900 pt-2'>
              Office Headquarters
            </h3>
            <p className='text-neutral-600 text-sm leading-relaxed'>
              GBLent Enterprise & GBL Jute Trade
              <br />
              Gulshan / Motijheel Commercial Area
              <br />
              Dhaka, Bangladesh
            </p>
            <span className='text-xs font-semibold text-neutral-400 uppercase tracking-wider pt-2'>
              Global Operations: Spain & Gulf Region
            </span>
          </motion.div>

          {/* Direct Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='flex flex-col gap-4 bg-neutral-50 border border-neutral-200/80 rounded-2xl p-8'
          >
            <div className='w-10 h-10 rounded-full bg-black text-white flex items-center justify-center'>
              <Phone className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium tracking-tight text-neutral-900 pt-2'>
              Direct Line
            </h3>
            <p className='text-neutral-600 text-sm leading-relaxed'>
              Primary Contact Number:
              <br />
              <a
                href='tel:01932220222'
                className='text-black font-semibold hover:underline'
              >
                01932220222
              </a>
            </p>
            <div className='flex items-center gap-2 text-xs text-neutral-500 pt-2'>
              <Clock className='w-4 h-4' />
              <span>Saturday – Thursday (9:00 AM – 6:00 PM)</span>
            </div>
          </motion.div>

          {/* Primary Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='flex flex-col gap-4 bg-neutral-50 border border-neutral-200/80 rounded-2xl p-8'
          >
            <div className='w-10 h-10 rounded-full bg-black text-white flex items-center justify-center'>
              <Mail className='w-5 h-5' />
            </div>
            <h3 className='text-lg font-medium tracking-tight text-neutral-900 pt-2'>
              Primary Email
            </h3>
            <p className='text-neutral-600 text-sm leading-relaxed'>
              Executive Management:
              <br />
              <a
                href='mailto:nahid@gblent.com'
                className='text-black font-semibold hover:underline break-all'
              >
                nahid@gblent.com
              </a>
            </p>
            <span className='text-xs font-semibold text-neutral-400 uppercase tracking-wider pt-2'>
              Response time: Within 24 hours
            </span>
          </motion.div>
        </div>

        {/* Departmental Email Directory Grid */}
        <div className='flex flex-col gap-8 pt-10 border-t border-neutral-200'>
          <div className='flex flex-col gap-2'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Direct Directory
            </span>
            <h2 className='text-2xl md:text-3xl font-medium tracking-tight text-neutral-900'>
              Departmental Contacts.
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {CONTACT_EMAILS.map((item, idx) => (
              <div
                key={idx}
                className='flex flex-col justify-between bg-neutral-50/60 border border-neutral-200 rounded-xl p-6 hover:border-neutral-400 transition-colors'
              >
                <div className='flex flex-col gap-2'>
                  <span className='text-xs font-semibold uppercase tracking-wider text-neutral-400'>
                    {item.role}
                  </span>
                  <a
                    href={`mailto:${item.email}`}
                    className='text-lg md:text-xl font-medium text-neutral-900 hover:text-black hover:underline break-all'
                  >
                    {item.email}
                  </a>
                  <p className='text-xs text-neutral-600 leading-relaxed pt-1'>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Section */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-neutral-200'>
          <div className='lg:col-span-5 flex flex-col gap-4'>
            <span className='text-xs uppercase tracking-widest text-neutral-400 font-semibold'>
              Send a Message
            </span>
            <h2 className='text-3xl font-medium tracking-tight text-neutral-900'>
              How can we assist you today?
            </h2>
            <p className='text-neutral-600 text-sm leading-relaxed'>
              Fill out the form and our team will route your inquiry to the
              appropriate department for prompt assistance.
            </p>
          </div>

          <div className='lg:col-span-7 bg-neutral-50 border border-neutral-200/80 rounded-2xl p-8'>
            {submitted ? (
              <div className='flex flex-col items-center justify-center text-center py-16 gap-4'>
                <CheckCircle2 className='w-12 h-12 text-emerald-600' />
                <h3 className='text-xl font-medium text-neutral-900'>
                  Message Sent Successfully
                </h3>
                <p className='text-sm text-neutral-600 max-w-sm'>
                  Thank you for reaching out. Our team has received your message
                  and will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  <div className='flex flex-col gap-2'>
                    <label className='text-xs font-semibold text-neutral-700 uppercase tracking-wider'>
                      Your Name
                    </label>
                    <input
                      type='text'
                      name='name'
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder='John Doe'
                      className='bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-black transition-colors'
                    />
                  </div>
                  <div className='flex flex-col gap-2'>
                    <label className='text-xs font-semibold text-neutral-700 uppercase tracking-wider'>
                      Email Address
                    </label>
                    <input
                      type='email'
                      name='email'
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder='john@example.com'
                      className='bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-black transition-colors'
                    />
                  </div>
                </div>

                <div className='flex flex-col gap-2'>
                  <label className='text-xs font-semibold text-neutral-700 uppercase tracking-wider'>
                    Subject
                  </label>
                  <input
                    type='text'
                    name='subject'
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder='Project Inquiry / Institutional Partnership'
                    className='bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-black transition-colors'
                  />
                </div>

                <div className='flex flex-col gap-2'>
                  <label className='text-xs font-semibold text-neutral-700 uppercase tracking-wider'>
                    Message
                  </label>
                  <textarea
                    name='message'
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder='Provide details about your inquiry...'
                    className='bg-white border border-neutral-200 rounded-xl p-4 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-black transition-colors resize-none'
                  />
                </div>

                <button
                  type='submit'
                  className='inline-flex items-center justify-center gap-2 bg-black text-white font-semibold text-xs uppercase tracking-wider px-8 py-4 rounded-full hover:bg-neutral-800 transition-all shadow-md cursor-pointer w-full sm:w-fit'
                >
                  <span>Send Message</span>
                  <Send className='w-4 h-4' />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
