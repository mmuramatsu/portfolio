import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mario Muramatsu Júnior — Full-Stack • Applied AI • Systems",
  description:
    "M.Sc. in Computer Science (USP), R&D Software Engineer, and former Waseda University (Tokyo) robotics HMI intern building full-stack platforms, applied ML pipelines, and native Rust systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#0b0f0e] text-[#f6f1e7] antialiased selection:bg-[#d99a2b] selection:text-[#0b0f0e]">
        {children}
      </body>
    </html>
  );
}
