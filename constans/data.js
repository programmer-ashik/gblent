import {
  Cpu,
  LifeBuoy,
  MapPinned,
  MonitorUp,
  ShieldCheck,
  Sprout,
  Truck,
  Terminal,
} from "lucide-react";

export { TEAM_MEMBERS } from "@/data/team";

// data/ongoingProjectsData.js
// Centralized dataset for ongoing projects to support future API integration.

export const ONGOING_PROJECTS = [
  {
    id: "proj-03",
    title: "Youth Robotics & Engineering Academy Network",
    slug: "youth-robotics-engineering-academy",
    category: "Education & Robotics",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1786792539/FIRST-youth-robotics_lquqrp.jpg",
    startDate: "March 10, 2026",
    possibleEndDate: "November 30, 2026",
    responsibleTeam: [
      {
        name: "Mahabub",
        role: "Senior Technician & Hardware Engineer",
        email: "technical@gblent.com",
      },
      {
        name: "Mohammad Khalek",
        role: "Senior Administrator",
        email: "admin@gblent.com",
      },
    ],
    todayProgress:
      "Shipped modular robotic kits to regional training centers and deployed interactive curriculum portal.",
    progressPercentage: 82,
    status: "Final Phase",
  },
  {
    id: "proj-04",
    title: "Oil & Gas Refinery Aerial Mapping Support",
    slug: "oil-gas-refinery-aerial-mapping",
    category: "Industrial Mapping & Inspection",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435376/Refinery_Aerial_Mapping_Technology_hmepjm.png",
    startDate: "Available on request",
    possibleEndDate: "Set per deployment",
    description:
      "GBLENT can support oil and gas refinery teams with aerial site mapping, visual documentation, and infrastructure inspection planning. Each deployment is scoped around site access, client requirements, and applicable aviation approvals.",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
    todayProgress:
      "Service capability; site assessment, access requirements, and deployment schedule are agreed with each client.",
    progressPercentage: 0,
    status: "Service Capability",
  },
  {
    id: "proj-05",
    title: "Flood & Hill Community Emergency Cargo Support",
    slug: "flood-hill-community-emergency-cargo",
    category: "Disaster Response & Logistics",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435371/Flood_and_Hill_Relief_Operations_kkeckg.png",
    startDate: "Available on request",
    possibleEndDate: "Set per deployment",
    description:
      "GBLENT can help plan cargo-drone support for flood-affected and hard-to-reach hill communities in Bangladesh, including delivery of essential relief supplies to designated handoff points. Operations depend on weather, payload limits, local coordination, and aviation approvals.",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
    todayProgress:
      "Service capability; routes, payloads, local coordination, and safety requirements are assessed for each response.",
    progressPercentage: 0,
    status: "Service Capability",
  },
  {
    id: "proj-06",
    title: "Agricultural Heavy-Lift Drone Logistics",
    slug: "agricultural-heavy-lift-drone-logistics",
    category: "Agriculture & Rural Logistics",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435371/lxz2208180358-dji-5331597_1920_cvdil0.jpg",
    startDate: "Available on request",
    possibleEndDate: "Set per deployment",
    description:
      "GBLENT can support agricultural operations with heavy-lift drone transport of suitable farm supplies and harvested goods between agreed locations, particularly where ground access is difficult. Payloads and routes are assessed against aircraft capacity and applicable operating rules.",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
    todayProgress:
      "Service capability; payload, route, landing areas, and operating requirements are determined per client.",
    progressPercentage: 0,
    status: "Service Capability",
  },
  {
    id: "proj-07",
    title: "Heavy-Lift Drone Transport for LED Display Projects",
    slug: "heavy-lift-drone-led-display-transport",
    category: "Aerial Cargo & Event Infrastructure",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435368/dji-flycart-100-front-hover-sunset-mountains-800x800-1-e1786532085341_gzgcwn.webp",
    startDate: "Available on request",
    possibleEndDate: "Set per deployment",
    description:
      "GBLENT can assess heavy-lift drone transport of LED display modules to approved, accessible handoff points at event and installation sites. Final rigging and installation are handled by qualified ground crews, with each operation subject to payload, site-safety, and aviation requirements.",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
    todayProgress:
      "Service capability; equipment, handoff locations, ground crews, and safety controls are planned per installation.",
    progressPercentage: 0,
    status: "Service Capability",
  },
  {
    id: "proj-08",
    title: "Riverbank, Char-Land & Cyclone Impact Mapping",
    slug: "riverbank-char-cyclone-impact-mapping",
    category: "Climate Resilience & Surveying",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435912/truongdinhanh-boat-9866008_1920_iurstv.jpg",
    startDate: "Available on request",
    possibleEndDate: "Set per deployment",
    description:
      "GBLENT can provide aerial mapping support for riverbank and char-land changes, as well as post-cyclone infrastructure assessment in Bangladesh. Survey scope, data outputs, and flight plans are agreed with the client and local authorities before deployment.",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
    todayProgress:
      "Service capability; survey areas, data requirements, and operating approvals are scoped per assignment.",
    progressPercentage: 0,
    status: "Service Capability",
  },
  {
    id: "proj-01",
    title: "European Sustainable Jute Supply Digital Hub",
    slug: "european-jute-supply-digital-hub",
    category: "Global Trade & Logistics",
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797071797/gbljute/1797071794961-e1d238e4837c_oqegnx.webp",
    startDate: "February 01, 2026",
    possibleEndDate: "October 15, 2026",
    responsibleTeam: [
      {
        name: "Choyon Ahmed",
        role: "Global Trade & Logistics Lead",
        email: "accounts@gblent.com",
      },
      {
        name: "Mohammad Khalek",
        role: "Senior Administrator",
        email: "admin@gblent.com",
      },
    ],
    todayProgress:
      "Completed container tracking dashboard integration and cleared Spanish customs compliance documentation protocols.",
    progressPercentage: 45,
    status: "Active Tracking",
  },
];
export const SERVICES_DATA = [
  {
    id: "serv-04",
    title: "Digital Architecture & Enterprise Software",
    slug: "digital-architecture-software",
    category: "Software & UI/UX",
    icon: Terminal,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797436574/Digital_Architecture_Workspace_Banner_zgjfpf.png",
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

  {
    id: "serv-03",
    title: "Autonomous Systems & Drone Architecture",
    slug: "autonomous-systems-drones",
    category: "Robotics & Engineering",
    icon: Cpu,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797436444/vectorbirds-networked-mission-architecture-EN-2550x1434_pydija.png",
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
    id: "serv-02",
    title: "Global Trade & Sustainable Jute Export",
    slug: "global-trade-jute-export",
    category: "International Trade",
    icon: Truck,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797071797/gbljute/1797071794961-e1d238e4837c_oqegnx.webp",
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
    id: "serv-05",
    title: "Flood & Hill Community Emergency Cargo Support",
    slug: "flood-hill-community-emergency-cargo",
    category: "Disaster Response & Logistics",
    icon: LifeBuoy,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435371/Flood_and_Hill_Relief_Operations_kkeckg.png",
    shortDesc:
      "On-request cargo-drone planning to help deliver essential relief supplies to flood-affected and hard-to-reach hill communities in Bangladesh.",
    fullDesc:
      "GBLENT can help plan cargo-drone support for flood-affected and hard-to-reach hill communities in Bangladesh, including delivery of essential relief supplies to designated handoff points. Routes, payloads, and deployment schedules are assessed for each response. Operations depend on weather, payload limits, local coordination, and applicable aviation approvals.",
    deliverables: [
      "Relief-route and payload planning",
      "Designated handoff-point assessment",
      "Weather and operational safety review",
      "Coordination with local responders and relevant authorities",
    ],
    availability: "Available on request",
    deploymentSchedule: "Set per deployment",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
  },
  {
    id: "serv-06",
    title: "Agricultural Heavy-Lift Drone Logistics",
    slug: "agricultural-heavy-lift-drone-logistics",
    category: "Agriculture & Rural Logistics",
    icon: Sprout,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435371/lxz2208180358-dji-5331597_1920_cvdil0.jpg",
    shortDesc:
      "Heavy-lift drone transport for suitable farm supplies and harvested goods, especially where ground access is difficult.",
    fullDesc:
      "GBLENT can support agricultural operations with heavy-lift drone transport of suitable farm supplies and harvested goods between agreed locations, particularly where ground access is difficult. Payloads, routes, and landing areas are assessed against aircraft capacity and applicable operating rules. Service is available on request, with each deployment scheduled by agreement.",
    deliverables: [
      "Farm-supply and suitable produce transport planning",
      "Payload and route feasibility assessment",
      "Rural landing and handoff-point planning",
      "Operating requirements and aviation approval review",
    ],
    availability: "Available on request",
    deploymentSchedule: "Set per deployment",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
  },
  {
    id: "serv-07",
    title: "Heavy-Lift Drone Transport for LED Display Projects",
    slug: "heavy-lift-drone-led-display-transport",
    category: "Aerial Cargo & Event Infrastructure",
    icon: MonitorUp,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435368/dji-flycart-100-front-hover-sunset-mountains-800x800-1-e1786532085341_gzgcwn.webp",
    shortDesc:
      "Heavy-lift drone transport of LED display modules to approved, accessible handoff points at event and installation sites.",
    fullDesc:
      "GBLENT can assess heavy-lift drone transport of LED display modules to approved, accessible handoff points at event and installation sites. Equipment, payload, site access, and handoff locations are planned per installation. Final rigging and installation are handled by qualified ground crews, and each operation is subject to site-safety and aviation requirements.",
    deliverables: [
      "LED module and payload feasibility assessment",
      "Transport planning to approved handoff locations",
      "Coordination with qualified ground installation crews",
      "Site-safety and aviation requirements review",
    ],
    availability: "Available on request",
    deploymentSchedule: "Set per deployment",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
  },
  {
    id: "serv-08",
    title: "Riverbank, Char-Land & Cyclone Impact Mapping",
    slug: "riverbank-char-cyclone-impact-mapping",
    category: "Climate Resilience & Surveying",
    icon: MapPinned,
    image:
      "https://res.cloudinary.com/dba0ebn3c/image/upload/v1797435912/truongdinhanh-boat-9866008_1920_iurstv.jpg",
    shortDesc:
      "Aerial mapping support for riverbank and char-land changes and post-cyclone infrastructure assessment in Bangladesh.",
    fullDesc:
      "GBLENT can provide aerial mapping support for riverbank and char-land changes, as well as post-cyclone infrastructure assessment in Bangladesh. Survey areas, data outputs, and flight plans are scoped with the client and local authorities before deployment. Service is available on request, with scheduling agreed for each assignment.",
    deliverables: [
      "Riverbank and char-land aerial mapping",
      "Post-cyclone infrastructure visual assessment",
      "Survey-area and data-output planning",
      "Flight-plan coordination with clients and local authorities",
    ],
    availability: "Available on request",
    deploymentSchedule: "Set per deployment",
    responsibleTeam: [
      {
        name: "GBLENT Engineering Team",
        role: "Drone Systems & Field Support",
        email: "technical@gblent.com",
      },
    ],
  },
];
