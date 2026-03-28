import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link';
import "./globals.css";
import styles from './layout.module.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Keith Virgines | Tech Portfolio",
  description: "Tech Portfolio of Keith Justine Virgines, showcasing backend troubleshooting, Git workflows, cryptography, and modern web development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <nav className={`glass-panel ${styles.navbar}`}>
          <div className={styles.navBrand}>
            <Link href="/" className="neon-text">Keith.Dev</Link>
          </div>
          <div className={styles.navLinks}>
            <Link href="/languages/c">C Demo</Link>
            <Link href="/languages/typescript">TypeScript</Link>
            <Link href="/languages/bash">Bash</Link>
          </div>
        </nav>
        <main className={styles.mainContent}>
          {children}
        </main>
      </body>
    </html>
  );
}
