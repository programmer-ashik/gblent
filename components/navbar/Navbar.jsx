// components/Navbar.jsx
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import DynamicIcon from "@/components/DynamicIcon";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { ACTION_ICONS, NAV_LINKS } from "@/constans/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef(null);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // 2. Effect is now strictly used for tracking external browser scroll events on the home page
  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll(); // Check initial position on mount

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  // Combine conditions: non-home pages are always treated as "scrolled" (solid background)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (label) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const toggleMobileSubmenu = (label) => {
    setMobileSubmenu(mobileSubmenu === label ? null : label);
  };

  // Helper to close all menus upon any navigation click
  const handleNavigationClick = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setMobileSubmenu(null);
  };

  const activeMenu = NAV_LINKS.find((item) => item.label === openDropdown);
  const showSolidBackground =
    !isHomePage || isScrolled || (activeMenu && activeMenu.columns);
  const useDarkText = showSolidBackground || !isHomePage;

  return (
    <header
      ref={navRef}
      className={`px-4 md:px-8 w-full fixed top-0 left-0 z-50 select-none transition-all duration-300 ease-out ${
        showSolidBackground
          ? "bg-white shadow-sm border-b border-neutral-200"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Main Nav Bar */}
      <div
        className={`max-w-7xl mx-auto h-20 flex items-center justify-between border-b transition-colors duration-300 ${
          showSolidBackground || !isHomePage
            ? "border-neutral-200 bg-transparent"
            : "border-white/20"
        }`}
      >
        {/* Left Side: Logo & Desktop Links */}
        <div className='flex items-center gap-8'>
          {/* Brand Logo / Icon */}
          <Link
            href='/'
            onClick={handleNavigationClick}
            className='flex items-center'
          >
            <div
              className={`relative w-16 h-16 rounded-full overflow-hidden shrink-0 flex items-center justify-center ${
                useDarkText
                  ? "bg-transparent text-white"
                  : "bg-transparent text-orange-500"
              }`}
            >
              <Image
                src='https://res.cloudinary.com/dba0ebn3c/image/upload/v1787504709/logo_qxaztf.png'
                alt='Brand Logo'
                width={60}
                height={60}
                className='object-cover w-full h-full'
              />
            </div>
            <div className='hidden sm:flex flex-col'>
              <span
                className={`text-sm font-bold tracking-tight leading-tight ${
                  useDarkText ? "text-neutral-900" : "text-white"
                }`}
              >
                Global Enterprise
              </span>
              <span
                className={`text-[10px] uppercase tracking-widest font-semibold ${
                  useDarkText ? "text-neutral-500" : "text-neutral-300"
                }`}
              >
                AV & Technology Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className='hidden md:flex items-center gap-8'>
            {NAV_LINKS.map((item) => {
              const hasDropdown = item.type === "dropdown";
              const isOpen = openDropdown === item.label;
              const isPathActive =
                pathname === item.path ||
                (item.path !== "/" && pathname?.startsWith(item.path));

              return (
                <div key={item.label} className='relative'>
                  {hasDropdown ? (
                    <button
                      onClick={() => toggleDropdown(item.label)}
                      className={`flex items-center gap-1 text-md transition-colors py-2 font-semibold ${
                        isOpen || isPathActive
                          ? "text-orange-500"
                          : useDarkText
                            ? "text-neutral-600 hover:text-orange-500"
                            : "text-neutral-200 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.path}
                      onClick={handleNavigationClick}
                      className={`flex items-center gap-1 text-md transition-colors py-2 font-semibold ${
                        isPathActive
                          ? "text-orange-500"
                          : useDarkText
                            ? "text-neutral-600 hover:text-orange-500"
                            : "text-neutral-200 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right Side: Action Icons & Mobile Toggle */}
        <div className='flex items-center gap-2 md:gap-4'>
          {ACTION_ICONS.map((action) => {
            const isExternal =
              action.path.startsWith("tel:") ||
              action.path.startsWith("mailto:");
            const linkClass = `group relative flex items-center justify-center w-10 h-10 rounded-full border border-transparent transition-all duration-300 ease-out hover:scale-105 active:scale-95 ${
              useDarkText
                ? "text-neutral-600 hover:bg-neutral-100 hover:border-neutral-200 hover:text-orange-500"
                : "text-white hover:bg-white/10 hover:border-white/20"
            }`;

            if (isExternal) {
              return (
                <a
                  key={action.label}
                  href={action.path}
                  title={action.label}
                  className={linkClass}
                >
                  <DynamicIcon
                    name={action.icon}
                    className='w-5 h-5 transition-transform duration-300 group-hover:rotate-6'
                    strokeWidth={1.5}
                  />
                </a>
              );
            }

            return (
              <Link
                key={action.label}
                href={action.path}
                onClick={handleNavigationClick}
                title={action.label}
                className={linkClass}
              >
                <DynamicIcon
                  name={action.icon}
                  className='w-5 h-5 transition-transform duration-300 group-hover:rotate-6'
                  strokeWidth={1.5}
                />
              </Link>
            );
          })}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-transparent transition-all duration-300 hover:scale-105 active:scale-95 ${
              useDarkText
                ? "text-neutral-700 hover:bg-neutral-100 hover:border-neutral-200"
                : "text-white hover:bg-white/10 hover:border-white/20"
            }`}
            aria-label='Toggle Mobile Menu'
          >
            {mobileMenuOpen ? (
              <X className='w-6 h-6' />
            ) : (
              <Menu className='w-6 h-6' />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu Dropdown Overlay */}
      <AnimatePresence>
        {activeMenu && activeMenu.columns && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className='hidden md:block absolute top-full left-0 w-full bg-background border-b border-neutral-200 shadow-2xl py-12 px-8'
          >
            <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start'>
              {/* Columns Data */}
              <div className='md:col-span-2 grid grid-cols-2 gap-8'>
                {activeMenu.columns.map((col, idx) => (
                  <div key={idx} className='flex flex-col gap-4'>
                    <h3 className='text-xl font-medium tracking-tight text-neutral-900'>
                      {col.title}
                    </h3>
                    <ul className='flex flex-col gap-3'>
                      {col.items.map((subItem) => (
                        <li key={subItem.label}>
                          <Link
                            href={subItem.path}
                            onClick={handleNavigationClick}
                            className='text-sm text-neutral-500 hover:text-orange-500 transition-colors'
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Featured Image & Promo Card on Right */}
              {activeMenu.featured && (
                <div className='flex flex-col gap-4 bg-neutral-50 p-6 rounded-xl border border-neutral-100'>
                  <div className='relative w-full h-40 rounded-lg overflow-hidden bg-neutral-200'>
                    <Image
                      src={activeMenu.featured.image}
                      alt='Featured Preview'
                      fill
                      className='object-cover'
                    />
                  </div>
                  <p className='text-xs text-neutral-600 leading-relaxed font-normal'>
                    {activeMenu.featured.title}
                  </p>
                  <Link
                    href={activeMenu.featured.linkPath}
                    onClick={handleNavigationClick}
                    className='inline-flex items-center gap-2 text-xs font-semibold text-orange-500 hover:underline uppercase tracking-wider'
                  >
                    {activeMenu.featured.linkText}
                    <ArrowRight className='w-3.5 h-3.5' />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100vh - 5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className='md:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-200 overflow-y-auto px-6 py-8 shadow-2xl flex flex-col justify-between'
          >
            <div className='flex flex-col gap-6'>
              <nav className='flex flex-col gap-4'>
                {NAV_LINKS.map((item) => {
                  const hasDropdown = item.type === "dropdown";
                  const isSubOpen = mobileSubmenu === item.label;
                  const isPathActive =
                    pathname === item.path ||
                    (item.path !== "/" && pathname?.startsWith(item.path));

                  return (
                    <div
                      key={item.label}
                      className='flex flex-col border-b border-neutral-100 pb-3'
                    >
                      {hasDropdown ? (
                        <button
                          onClick={() => toggleMobileSubmenu(item.label)}
                          className={`flex items-center justify-between text-lg font-medium transition-colors py-1 ${
                            isSubOpen || isPathActive
                              ? "text-orange-500 font-semibold"
                              : "text-neutral-700"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              isSubOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.path}
                          onClick={handleNavigationClick}
                          className={`text-lg font-medium py-1 ${
                            isPathActive
                              ? "text-orange-500 font-semibold"
                              : "text-neutral-700"
                          }`}
                        >
                          {item.label}
                        </Link>
                      )}

                      {/* Mobile Accordion Submenu Items */}
                      {hasDropdown && isSubOpen && item.columns && (
                        <div className='flex flex-col pl-4 mt-3 space-y-4 border-l border-neutral-200'>
                          {item.columns.map((col, cIdx) => (
                            <div key={cIdx} className='flex flex-col gap-2'>
                              <span className='text-xs uppercase tracking-wider text-neutral-400 font-semibold'>
                                {col.title}
                              </span>
                              {col.items.map((subItem) => (
                                <Link
                                  key={subItem.label}
                                  href={subItem.path}
                                  onClick={handleNavigationClick}
                                  className='text-sm text-neutral-600 hover:text-orange-500 py-1 transition-colors'
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </div>
                          ))}

                          {/* Mobile Featured Preview Box */}
                          {item.featured && (
                            <div className='mt-2 bg-neutral-50 p-4 rounded-xl border border-neutral-100 flex flex-col gap-3'>
                              <div className='relative w-full h-32 rounded-lg overflow-hidden bg-neutral-200'>
                                <Image
                                  src={item.featured.image}
                                  alt='Featured Preview'
                                  fill
                                  className='object-cover'
                                />
                              </div>
                              <p className='text-xs text-neutral-600 leading-relaxed'>
                                {item.featured.title}
                              </p>
                              <Link
                                href={item.featured.linkPath}
                                onClick={handleNavigationClick}
                                className='inline-flex items-center gap-2 text-xs font-semibold text-orange-500 uppercase tracking-wider'
                              >
                                {item.featured.linkText}
                                <ArrowRight className='w-3.5 h-3.5' />
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Footer Meta */}
            <div className='pt-8 mt-8 border-t border-neutral-100 text-center text-xs text-neutral-400'>
              © {new Date().getFullYear()} Global Enterprise. All rights
              reserved.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
