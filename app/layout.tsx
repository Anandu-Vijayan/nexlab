import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Nexlab - Expert Online Tuition",
    template: "%s | Nexlab",
  },
  description: "Transform your learning journey with expert online tuition. Join thousands of students achieving their academic goals.",
  keywords: ["online tuition", "EdTech", "online education", "tutoring", "e-learning", "Nexlab"],
  authors: [{ name: "Nexlab" }],
  creator: "Nexlab",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexlab.com",
    siteName: "Nexlab",
    title: "Nexlab - Expert Online Tuition",
    description: "Transform your learning journey with expert online tuition",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexlab - Expert Online Tuition",
    description: "Transform your learning journey with expert online tuition",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
