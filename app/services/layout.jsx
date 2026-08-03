import { generateMetadata } from "../lib/seo";

export const metadata = generateMetadata({
  title: "Services",
  description:
    "Explore enterprise-grade hardware, technical architecture, and custom software services by Gblent.",
  path: "/services",
});

export default function ServicesLayout({ children }) {
  return <div className=' pb-16 max-w-full px-0'>{children}</div>;
}
