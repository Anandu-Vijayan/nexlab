"use client";

import { benefits } from "@/lib/constants";
import { Award, Lightbulb, Zap, ClipboardCheck, BarChart3, DollarSign, Shield, Headphones, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, LucideIcon> = {
  Award,
  Lightbulb,
  Zap,
  ClipboardCheck,
  BarChart3,
  DollarSign,
  Shield,
  Headphones,
};

export function Benefits() {
  const studentBenefits = benefits.filter((b) => b.category === "student");
  const parentBenefits = benefits.filter((b) => b.category === "parent");

  return (
    <section className="py-20 sm:py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Benefits for Everyone</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover what makes Nexlab the right choice for students and parents
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Student Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-center lg:text-left">For Students</h3>
            <div className="space-y-4">
              {studentBenefits.map((benefit, index) => {
                const Icon = iconMap[benefit.icon] || Award;
                return (
                  <motion.div
                    key={benefit.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-lg bg-background border"
                  >
                    <div className="flex-shrink-0">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Parent Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-center lg:text-left">For Parents</h3>
            <div className="space-y-4">
              {parentBenefits.map((benefit, index) => {
                const Icon = iconMap[benefit.icon] || Award;
                return (
                  <motion.div
                    key={benefit.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-lg bg-background border"
                  >
                    <div className="flex-shrink-0">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
