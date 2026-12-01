import type { Metadata } from "next"
import { Inter, Outfit } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import ThemeProvider from "@/components/ThemeProvider"
import ThemeToggle from "@/components/ThemeToggle"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

const siteUrl = "https://nirmalvg.github.io"
const ogImageUrl = `${siteUrl}/og-image.jpg`

export const metadata: Metadata = {
  title:
    "Nirmal V G | React / Next.js Frontend Engineer — TypeScript · AI-Integrated Web Apps",
  description:
    "Portfolio of Nirmal V G — Frontend engineer with nearly 2 years of professional experience shipping production React and Next.js (App Router) applications in TypeScript across 13+ client projects, plus full-stack AI products built end to end.",
  keywords: [
    "Nirmal V G",
    "React / Next.js Frontend Engineer",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "TanStack Query",
    "AI-Integrated Web Apps",
    "RAG",
    "FastAPI",
    "PostgreSQL",
    "Portfolio",
    "Kerala",
  ],
  authors: [{ name: "Nirmal V G", url: siteUrl }],
  creator: "Nirmal V G",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Nirmal V G | React / Next.js Frontend Engineer",
    description:
      "Shipping production React and Next.js (App Router) applications in TypeScript across 13+ client projects, and building full-stack AI products end to end.",
    url: siteUrl,
    siteName: "Nirmal V G — Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Nirmal V G — React / Next.js Frontend Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirmal V G | React / Next.js Frontend Engineer",
    description:
      "Shipping production React and Next.js (App Router) applications in TypeScript across 13+ client projects, and building full-stack AI products end to end.",
    images: [ogImageUrl],
  },
  other: {
    "theme-color": "#050505",
    "og:image:secure_url": ogImageUrl,
    "og:image:type": "image/jpeg",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="antialiased" suppressHydrationWarning>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
        >{`(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}})()`}</Script>
        <ThemeProvider>
          <ThemeToggle />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
