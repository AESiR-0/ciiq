"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Globe, Lock, CheckCircle, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "Secure Verification",
    description: "Advanced encryption and security protocols ensure your certificates are verified safely and reliably.",
    benefits: ["End-to-end encryption", "Secure API endpoints", "Audit trail logging"]
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get immediate verification results with our high-performance infrastructure and optimized database queries.",
    benefits: ["Sub-second response times", "Real-time processing", "High availability"]
  },
  {
    icon: Globe,
    title: "Global Recognition",
    description: "Internationally recognized verification system trusted by leading cybersecurity organizations worldwide.",
    benefits: ["ISO compliance", "International standards", "Cross-border verification"]
  },
  {
    icon: Lock,
    title: "Privacy Protection",
    description: "Your personal information is protected with industry-leading privacy measures and GDPR compliance.",
    benefits: ["Data encryption", "Privacy by design", "GDPR compliant"]
  },
  {
    icon: CheckCircle,
    title: "Quality Assurance",
    description: "Rigorous verification processes ensure only legitimate certificates are validated and recognized.",
    benefits: ["Multi-layer validation", "Fraud detection", "Quality control"]
  },
  {
    icon: Users,
    title: "Enterprise Ready",
    description: "Scalable solutions for organizations of all sizes with dedicated support and custom integrations.",
    benefits: ["Bulk verification", "API integration", "Custom solutions"]
  }
];

export function Features() {
  return (
    <Section id="features" className="bg-surface/30">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 animate-fade-in"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4 animate-slide-up">
            Why Choose Cyber Intel IQ?
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto animate-slide-up">
            Our platform combines cutting-edge technology with industry expertise 
            to provide the most reliable certificate verification system available.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="animate-scale-in"
            >
              <Card className="h-full hover:border-primary/30 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors animate-float">
                      <feature.icon className="h-6 w-6 text-primary animate-rotate-slow" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-text">
                      {feature.title}
                    </h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-text-muted mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center space-x-2 text-sm text-text-muted">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
