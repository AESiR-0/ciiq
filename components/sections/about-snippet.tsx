"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Target, Users, Award } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Users, value: "50,000+", label: "Verified Professionals" },
  { icon: Award, value: "99.9%", label: "Verification Accuracy" },
  { icon: Target, value: "150+", label: "Countries Served" }
];

export function AboutSnippet() {
  return (
    <Section id="about" className="bg-bg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-text">
                Trusted by Cybersecurity Professionals Worldwide
              </h2>
              <p className="text-lg text-text-muted leading-relaxed">
                Cyber Intel IQ is the leading platform for certificate verification 
                in the cybersecurity industry. We provide secure, reliable, and 
                instant verification services that help organizations validate 
                the credentials of their workforce.
              </p>
              <p className="text-text-muted leading-relaxed">
                Our mission is to create a more secure digital world by ensuring 
                that cybersecurity professionals have verifiable credentials that 
                can be trusted by employers, clients, and regulatory bodies.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-2xl font-heading font-bold text-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-muted">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <Button asChild variant="outline" size="lg" className="group">
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-panel p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-heading font-semibold text-text mb-2">
                    Our Impact
                  </h3>
                  <p className="text-text-muted text-sm">
                    Trusted by leading organizations worldwide
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg border border-primary/20">
                    <div className="flex items-center space-x-3">
                      <div className="h-3 w-3 bg-success rounded-full"></div>
                      <span className="text-sm font-medium text-text">Fortune 500 Companies</span>
                    </div>
                    <span className="text-sm text-text-muted">200+</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg border border-primary/20">
                    <div className="flex items-center space-x-3">
                      <div className="h-3 w-3 bg-primary rounded-full"></div>
                      <span className="text-sm font-medium text-text">Government Agencies</span>
                    </div>
                    <span className="text-sm text-text-muted">50+</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg border border-primary/20">
                    <div className="flex items-center space-x-3">
                      <div className="h-3 w-3 bg-cta rounded-full"></div>
                      <span className="text-sm font-medium text-text">Educational Institutions</span>
                    </div>
                    <span className="text-sm text-text-muted">300+</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
