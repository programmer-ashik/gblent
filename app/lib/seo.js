// lib/seo.js
export function generateMetadata({ title, description, path = "" }) {
  const baseUrl = "https://gblent.com";
  const fullTitle =
    title === "Home" ? "GblEnt — Building the Future" : `${title} | GblEnt`;
  const url = `${baseUrl}${path}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "GblEnt",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
