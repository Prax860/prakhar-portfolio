import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import "./globals.css"
import { ContentWrapper } from "../components/content-wrapper"

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.prax860.me"),
  title: {
    default: "Prakhar Gupta",
    template: "%s | Prakhar Gupta",
  },
  description: "Developer.",
  icons: {
    icon: "/favicon.ico",
    apple: "/download.jpg",
  },
  openGraph: {
    title: "Prakhar Gupta",
    description: "Developer.",
    url: "https://www.prax860.me",
    siteName: "Prakhar Gupta",
    locale: "en_US",
    type: "website",
    images: ["https://www.prax860.me/og/home"],
  },
  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  twitter: {
    title: "Prakhar Gupta",
    card: "summary_large_image",
    creator: "@prax860",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${geistMono.variable} antialiased min-h-screen font-mono`}
      >
        <ContentWrapper>
          {children}
        </ContentWrapper>
      </body>
    </html>
  )
}
