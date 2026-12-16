import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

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
    default: "Global Enterprise — AV, Communication & Technology Solutions",
    template: "%s | Global Enterprise",
  },
  description:
    "Global Enterprise is Bangladesh's leading specialist in Audio-Visual, Communication, Surveillance, and Integrated Technology Solutions for government, defense, and commercial sectors.",
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body
        className='bg-background text-custom-text antialiased'
        suppressHydrationWarning
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
