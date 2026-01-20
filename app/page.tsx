import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { WhyChoose } from "@/components/sections/why-choose";
import { CoursesOverview } from "@/components/sections/courses-overview";
import { Benefits } from "@/components/sections/benefits";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Nexlab - Transform Your Learning Journey with Expert Online Tuition",
  description: "Join thousands of students achieving their academic goals with personalized, interactive online classes from expert tutors at Nexlab.",
  keywords: ["online tuition", "EdTech", "online education", "tutoring", "e-learning"],
  openGraph: {
    title: "Nexlab - Expert Online Tuition",
    description: "Transform your learning journey with expert online tuition",
    type: "website",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <WhyChoose />
      <CoursesOverview />
      <Benefits />
      <Testimonials />
      <CTA />
    </main>
  );
}
