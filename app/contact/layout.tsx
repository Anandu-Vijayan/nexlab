import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Nexlab. Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  openGraph: {
    title: "Contact Us | Nexlab",
    description: "Get in touch with Nexlab",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
