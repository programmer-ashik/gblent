import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://gblent.com"),
  title: {
    default: "Gblent — European Minimalist Design & Digital Craft",
    template: "%s | Gblent",
  },
  description:
    "Crafting exceptional digital experiences with timeless European design principles.",
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body className={` bg-background text-custom-text antialiased`}>
        {/* Persistent Header Navbar */}
        <Navbar />
        {/* Main Content with top spacing to account for fixed header */}
        <main className=' min-h-screen'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
