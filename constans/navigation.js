// constants/navigation.js

// constants/navigation.js

export const NAV_LINKS = [
  {
    label: "Our Service",
    path: "/services",
    type: "dropdown",
    columns: [
      {
        title: "Services & Maintenance",
        items: [
          { label: "Drone & Robotic", path: "/services/drone-robotic" },
          { label: "Camera Systems", path: "/services/camera" },
          { label: "Precision Scanner", path: "/services/scanner" },
        ],
      },
      {
        title: "Enterprise Solutions",
        items: [
          { label: "Conference System", path: "/services/conference-system" },
          { label: "Network Equipment", path: "/services/network-equipment" },
          { label: "Custom Software", path: "/services/software" },
        ],
      },
    ],
    featured: {
      title: "Discover elite engineering support and custom installations.",
      linkText: "Explore services",
      linkPath: "/services",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    label: "Our Products",
    path: "/products",
    type: "simple", // or simple link if no dropdown needed
  },
  {
    label: "Buy Online",
    path: "/buy-online",
    type: "dropdown",
    columns: [
      {
        title: "Buy online",
        items: [
          { label: "RC Drone", path: "/buy-online/rc-drone" },
          { label: "GBLmeet Camera", path: "/buy-online/gblmeet-camera" },
          {
            label: "Network Accessories",
            path: "/buy-online/network-accessories",
          },
          { label: "Digital Display", path: "/buy-online/digital-display" },
        ],
      },
      {
        title: "Gblent Trade-in",
        items: [{ label: "Start rating", path: "/buy-online/trade-in" }],
      },
    ],
    featured: {
      title:
        "Discover genuine Gblent accessories now. For the right equipment and even more storage space.",
      linkText: "Buy online",
      linkPath: "/buy-online",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
    },
  },
];

export const ACTION_ICONS = [
  { label: "Profile", path: "/profile", icon: "User" },
  { label: "Cart", path: "/cart", icon: "ShoppingCart" },
  { label: "Wishlist", path: "/wishlist", icon: "Heart" },
  { label: "Contact", path: "/contact", icon: "MapPin" },
];
