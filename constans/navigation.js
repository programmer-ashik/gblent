// constants/navigation.js

export const NAV_LINKS = [
  {
    label: "Home",
    path: "/",
    type: "simple",
  },
  {
    label: "About",
    path: "/about",
    type: "simple",
  },
  {
    label: "Services",
    path: "/services",
    type: "dropdown",
    columns: [
      {
        title: "Audio-Visual Solutions",
        items: [
          { label: "Conference Room AV", path: "/services/conference-system" },
          { label: "Video Conferencing", path: "/services/conference-system" },
          { label: "LED Video Walls", path: "/services/camera" },
        ],
      },
      {
        title: "Security & Communication",
        items: [
          { label: "CCTV & Surveillance", path: "/services/camera" },
          {
            label: "Network Infrastructure",
            path: "/services/network-equipment",
          },
          { label: "Custom Software", path: "/services/software" },
        ],
      },
    ],
    featured: {
      title:
        "Turnkey AV, communication, and surveillance solutions for government and defense organizations.",
      linkText: "Explore all services",
      linkPath: "/services",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    label: "Buy Online",
    path: "https://rcdrone.gblent.com",
    type: "dropdown",
    columns: [
      {
        title: "Buy online",
        items: [
          { label: "GBL RC Drone", path: "https://rcdrone.gblent.com" },
          { label: "GBLmeet Camera", path: "https://www.gblmeet.com" },
        ],
      },
      {
        title: "Gblent Trade-in",
        items: [{ label: "GBLJUTE", path: "https://www.gbltrade.es" }],
      },
    ],
    featured: {
      title:
        "Discover genuine Gblent accessories now. For the right equipment and even more storage space.",
      linkText: "Buy online",
      linkPath: "https://rcdrone.gblent.com",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    label: "Projects",
    path: "/ongoing-projects",
    type: "simple",
  },
  {
    label: "Clients",
    path: "/#clients",
    type: "simple",
  },
];

export const ACTION_ICONS = [
  { label: "Contact", path: "/contact", icon: "MapPin" },
  { label: "Call Us", path: "tel:+8801932220222", icon: "Phone" },
];
