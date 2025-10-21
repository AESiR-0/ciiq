"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Globe, Lock, CheckCircle, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "Cyber Analyst Kickstarter",
    description: "6 hands-on sessions covering practical aspects of Threat Intelligence basics, real-world threat analysis, and open-source tools.",
    benefits: ["VirusTotal & Abuse.ch", "Real-world threat analysis", "Open-source tools"]
  },
  {
    icon: Zap,
    title: "Career Mentorship",
    description: "Personalized roadmap and skillset mapping for students, career switchers, and early professionals.",
    benefits: ["Domain alignment", "Job role clarity", "WhatsApp community support"]
  },
  {
    icon: Globe,
    title: "College Programs",
    description: "Semester-long cybersecurity coaching program for higher education institutions with practical skills training.",
    benefits: ["SOC analysis", "OSINT training", "Career readiness"]
  },
  {
    icon: Lock,
    title: "Threat Intelligence Focus",
    description: "Specialized training in threat intelligence, incident detection, and dark web awareness for modern defenders.",
    benefits: ["CTI fundamentals", "Incident response", "Dark web monitoring"]
  },
  {
    icon: CheckCircle,
    title: "Practical Learning",
    description: "Hands-on approach with real-world scenarios, tools, and techniques used by professional cybersecurity teams.",
    benefits: ["Real-world scenarios", "Professional tools", "Industry practices"]
  },
  {
    icon: Users,
    title: "Accessible Education",
    description: "Affordable and actionable cybersecurity education designed for small businesses and non-technical individuals.",
    benefits: ["Small business focus", "Non-technical friendly", "Affordable pricing"]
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
            Why Choose Cyber Intel IQ Ventures?
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto animate-slide-up">
            We bridge the gap between cybersecurity education, cyber awareness, and real-world job readiness 
            through practical threat intelligence education and affordable intelligence-driven services.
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
