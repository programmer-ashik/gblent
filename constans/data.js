import {
  ArrowUpRight,
  Cpu,
  Globe,
  ShieldCheck,
  Truck,
  Layers,
  Terminal,
} from "lucide-react";
export const TEAM_MEMBERS = [
  {
    id: "ceo-1",
    name: "A. R. Al-Amin",
    role: "Chief Executive Officer & Founder",
    rank: "Executive Commander",
    experience: "12+ Years",
    workSince: "2014",
    department: "Executive Leadership & Global Trade",
    bio: "Spearheading global strategy, international export partnerships across Spain and Gulf territories, and institutional enterprise expansion.",
    opinion:
      "Building GBLent from the ground up has taught me that sovereign technological independence and rigorous international trade standards go hand in hand. Every milestone we achieve reinforces our commitment to excellence.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775645/avatar_mbzdwc.jpg",
    email: "nahid@gblent.com",
    isLeader: true,
    socials: {
      website: "https://gblent.com",
      profileUrl: "https://linkedin.com",
      email: "nahid@gblent.com",
    },
  },
  {
    id: "member-2",
    name: "Tanvir Ahmed",
    role: "Head of Autonomous Systems",
    rank: "Senior Technical Director",
    experience: "8+ Years",
    workSince: "2018",
    department: "Robotics & Hardware",
    bio: "Directing engineering pipelines for enterprise drone architecture, aerial survey tech, and institutional robotics programs.",
    opinion:
      "Engineering autonomous hardware for state institutions requires unyielding precision. Knowing our systems perform flawlessly under strict security mandates is our greatest reward.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775645/avatar_mbzdwc.jpg",
    email: "technical@gblent.com",
    isLeader: false,
    socials: {
      website: "https://gblent.com",
      profileUrl: "https://linkedin.com",
      email: "technical@gblent.com",
    },
  },
  {
    id: "member-3",
    name: "Nusrat Jahan",
    role: "Director of Digital Architecture",
    rank: "Principal Architect",
    experience: "7+ Years",
    workSince: "2019",
    department: "Software & UI/UX",
    bio: "Guiding minimalist European design standards, high-performance web platforms, and scalable system infrastructure.",
    opinion:
      "Digital architecture is not just about writing code; it is about creating secure, intuitive gateways that reflect a company's core authority and global prestige.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775645/avatar_mbzdwc.jpg",
    email: "admin@gblent.com",
    isLeader: false,
    socials: {
      website: "https://gblent.com",
      profileUrl: "https://linkedin.com",
      email: "admin@gblent.com",
    },
  },
  {
    id: "member-4",
    name: "Farhan Hossain",
    role: "Global Trade & Logistics Lead",
    rank: "Operations Director",
    experience: "9+ Years",
    workSince: "2017",
    department: "Jute & Supply Chain",
    bio: "Managing international sourcing and execution protocols for premium sustainable jute exports to European and Middle Eastern markets.",
    opinion:
      "Bridging Bangladeshi agricultural heritage with high-end Spanish and Gulf markets is a profound responsibility. Efficiency and transparency drive every shipment.",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785775645/avatar_mbzdwc.jpg",
    email: "accounts@gblent.com",
    isLeader: false,
    socials: {
      website: "https://gbljute.com",
      profileUrl: "https://linkedin.com",
      email: "accounts@gblent.com",
    },
  },
];
// data/ongoingProjectsData.js
// Centralized dataset for ongoing projects to support future API integration.

export const ONGOING_PROJECTS = [
  {
    id: "proj-01",
    title: "National Border Thermal Surveillance Expansion",
    slug: "national-border-thermal-surveillance",
    category: "Defense Hardware",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750714/image-removebg-preview_1_qzwjra.png",
    startDate: "January 15, 2026",
    possibleEndDate: "December 30, 2026",
    responsibleTeam: [
      {
        name: "Tanvir Ahmed",
        role: "Head of Autonomous Systems",
        email: "technical@gblent.com",
      },
      {
        name: "A. R. Al-Amin",
        role: "CEO & Executive Commander",
        email: "nahid@gblent.com",
      },
    ],
    todayProgress:
      "Successfully calibrated thermal optics nodes and established secure satellite relay link for sector Alpha.",
    progressPercentage: 68,
    status: "In Progress",
  },
  {
    id: "proj-02",
    title: "European Sustainable Jute Supply Digital Hub",
    slug: "european-jute-supply-digital-hub",
    category: "Global Trade & Logistics",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750939/gbl-removebg-preview_klosg5.png",
    startDate: "February 01, 2026",
    possibleEndDate: "October 15, 2026",
    responsibleTeam: [
      {
        name: "Farhan Hossain",
        role: "Global Trade & Logistics Lead",
        email: "accounts@gblent.com",
      },
      {
        name: "Nusrat Jahan",
        role: "Director of Digital Architecture",
        email: "admin@gblent.com",
      },
    ],
    todayProgress:
      "Completed container tracking dashboard integration and cleared Spanish customs compliance documentation protocols.",
    progressPercentage: 45,
    status: "Active Tracking",
  },
  {
    id: "proj-03",
    title: "Youth Robotics & Engineering Academy Network",
    slug: "youth-robotics-engineering-academy",
    category: "Education & Robotics",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750985/gblent-tech-foundation_logo_qjwvqf.png",
    startDate: "March 10, 2026",
    possibleEndDate: "November 30, 2026",
    responsibleTeam: [
      {
        name: "Tanvir Ahmed",
        role: "Head of Autonomous Systems",
        email: "technical@gblent.com",
      },
      {
        name: "Nusrat Jahan",
        role: "Director of Digital Architecture",
        email: "admin@gblent.com",
      },
    ],
    todayProgress:
      "Shipped modular robotic kits to regional training centers and deployed interactive curriculum portal.",
    progressPercentage: 82,
    status: "Final Phase",
  },
];
export const SERVICES_DATA = [
  {
    id: "serv-01",
    title: "Defense Hardware & Surveillance Networks",
    slug: "defense-hardware-surveillance",
    category: "Institutional Defense",
    icon: ShieldCheck,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750714/image-removebg-preview_1_qzwjra.png",
    shortDesc:
      "Enterprise-grade radar, thermal optics nodes, and secure command hardware deployed for national defense infrastructure.",
    fullDesc:
      "Our defense hardware solutions provide uncompromising reliability in sensitive border and high-security zones. We engineer, source, and integrate state-of-the-art radar tracking, thermal imaging arrays, and encrypted command display consoles designed for zero-downtime operation under extreme environmental conditions.",
    deliverables: [
      "Thermal & Infrared Optics Nodes",
      "Encrypted Command Center Displays",
      "Perimeter Radar Surveillance Integration",
      "Rapid Field Maintenance Protocols",
    ],
  },
  {
    id: "serv-02",
    title: "Global Trade & Sustainable Jute Export",
    slug: "global-trade-jute-export",
    category: "International Trade",
    icon: Truck,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750939/gbl-removebg-preview_klosg5.png",
    shortDesc:
      "Streamlined maritime logistics connecting Bangladeshi agricultural jute producers directly with European and Gulf distribution networks.",
    fullDesc:
      "Operating via GBL Jute Global (Spain & Gulf), we manage large-scale agricultural commodity exports. We bridge local cultivation excellence with stringent European trade standards, offering fully compliant supply chain logistics, customs brokerage, and container tracking.",
    deliverables: [
      "Maritime Export Logistics & Freight",
      "European & Gulf Compliance Management",
      "Sustainable Raw Jute Sourcing",
      "Real-Time Shipment Tracking Dashboard",
    ],
  },
  {
    id: "serv-03",
    title: "Autonomous Systems & Drone Architecture",
    slug: "autonomous-systems-drones",
    category: "Robotics & Engineering",
    icon: Cpu,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750985/gblent-tech-foundation_logo_qjwvqf.png",
    shortDesc:
      "High-precision topographical aerial mapping drones and robotic hardware development for municipal and agricultural planning.",
    fullDesc:
      "We design and deploy advanced aerial drone systems and modular robotics frameworks. From 5,000-square-kilometer topographical mapping deployments to youth technical academies, our systems deliver precision data collection and foster future engineering leadership.",
    deliverables: [
      "Topographical Aerial Drone Mapping",
      "Modular Robotics Training Kits",
      "Automated Sensor Calibration",
      "Youth Technical Academy Curriculums",
    ],
  },
  {
    id: "serv-04",
    title: "Digital Architecture & Enterprise Software",
    slug: "digital-architecture-software",
    category: "Software & UI/UX",
    icon: Terminal,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1785750667/image-removebg-preview_f42ly5.png",
    shortDesc:
      "Minimalist, high-performance web platforms, secure database infrastructure, and institutional portals built to global standards.",
    fullDesc:
      "Our digital architecture division constructs robust, secure web platforms and enterprise software solutions. Emphasizing clean European minimalist design principles, high-speed execution, and military-grade data security, we build the digital backbone for modern institutions.",
    deliverables: [
      "Custom Enterprise Web Platforms",
      "Secure Database Architecture",
      "Minimalist UI/UX Design Systems",
      "API Integration & Cloud Hosting",
    ],
  },
];
