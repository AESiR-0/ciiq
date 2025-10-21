"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const features = [
  "Threat Intelligence Training",
  "Blue Team Skills",
  "Career Mentorship",
];

export function Hero() {
  return (
    <Section className="relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 -z-10">
        <NetworkAnimation />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 animate-fade-in"
          >
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text leading-tight animate-slide-up"
              >
                Advance Your{" "}
                <span className="text-primary animate-pulse-glow">Cybersecurity</span>{" "}
                Career
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-text-muted leading-relaxed animate-slide-up"
              >
                Practical threat intelligence education and affordable 
                intelligence-driven services for students, professionals, and businesses.
              </motion.p>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 animate-slide-up"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center space-x-2 text-sm text-text-muted animate-slide-left"
                >
                  <CheckCircle className="h-4 w-4 text-success animate-bounce-in" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 animate-bounce-in"
            >
              <Button asChild variant="cta" size="lg" className="group animate-pulse-glow hover:animate-wiggle">
                <Link href="/about">
                  Explore Programs
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="hover:animate-scale-in">
                <Link href="/verify">
                  Verify Certificate
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative animate-float"
          >
            <div className="glass-panel p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Shield className="h-8 w-8 text-primary animate-rotate-slow" />
                  <div>
                    <h3 className="font-heading font-semibold text-text">
                      Cyber Analyst Kickstarter
                    </h3>
                    <p className="text-sm text-text-muted">
                      6 hands-on sessions covering Threat Intelligence
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-surface/50 rounded-lg p-4 border border-primary/20">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="h-2 w-2 bg-success rounded-full"></div>
                      <span className="text-sm font-medium text-text">Threat Intelligence</span>
                    </div>
                    <p className="text-xs text-text-muted">
                      Open-source tools & real-world analysis
                    </p>
                  </div>
                  
                  <div className="bg-surface/50 rounded-lg p-4 border border-primary/20">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="h-2 w-2 bg-warning rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-text">Career Mentorship</span>
                    </div>
                    <p className="text-xs text-text-muted">
                      Personalized roadmap & skillset mapping
                    </p>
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

function NetworkAnimation() {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Network nodes */}
        {Array.from({ length: 20 }, (_, i) => (
          <motion.circle
            key={i}
            cx={Math.random() * 1200}
            cy={Math.random() * 800}
            r="2"
            fill="currentColor"
            className="text-primary/30"
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Network connections */}
        {Array.from({ length: 15 }, (_, i) => (
          <motion.line
            key={`line-${i}`}
            x1={Math.random() * 1200}
            y1={Math.random() * 800}
            x2={Math.random() * 1200}
            y2={Math.random() * 800}
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary/20"
            animate={{
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
