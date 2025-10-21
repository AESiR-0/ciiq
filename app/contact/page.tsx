"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle, AlertCircle } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "enquiry@cyberinteliqventures.com",
    href: "mailto:enquiry@cyberinteliqventures.com",
    description: "Send us an email and we'll respond within 24 hours"
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 91725 31959",
    href: "tel:+919172531959",
    description: "Call us during business hours (9 AM - 6 PM IST)"
  },
  {
    icon: MapPin,
    title: "Address",
    value: "Hinjewadi, Pune-57",
    href: "https://maps.google.com/?q=Hinjewadi+Pune+57",
    description: "Visit our headquarters in Tech City"
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91 91725 31959",
    href: "https://wa.me/919172531959",
    description: "Chat with us on WhatsApp for quick support"
  }
];

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [state, setState] = useState<ContactFormState>({
    status: "idle",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ status: "loading", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setState({ 
          status: "success", 
          message: "Thank you for your message! We'll get back to you within 24 hours." 
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
      } else {
        setState({ 
          status: "error", 
          message: data.message || "Something went wrong. Please try again." 
        });
      }
    } catch (error) {
      setState({ 
        status: "error", 
        message: "Network error. Please try again." 
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-bg to-surface/30">
          <Container>
            <div className="text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-text">
                  Contact Cyber Intel IQ Ventures
                </h1>
                <p className="text-xl text-text-muted leading-relaxed">
                  Have questions about our training programs or want to collaborate? 
                  We'd love to hear from you and help you advance your cybersecurity career.
                </p>
              </motion.div>
            </div>
          </Container>
        </Section>

        {/* Contact Methods */}
        <Section>
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactInfo.map((contact, index) => (
                <motion.div
                  key={contact.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="text-center hover:border-primary/30 transition-all duration-300 h-full">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <contact.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-heading font-semibold text-text mb-2">
                        {contact.title}
                      </h3>
                      <a
                        href={contact.href}
                        className="text-primary hover:text-cta transition-colors font-medium mb-2 block"
                      >
                        {contact.value}
                      </a>
                      <p className="text-text-muted text-sm">
                        {contact.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Contact Form */}
        <Section className="bg-surface/30">
          <Container>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Form */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card>
                    <CardHeader>
                      <h2 className="text-2xl font-heading font-semibold text-text">
                        Send us a Message
                      </h2>
                      <p className="text-text-muted">
                        Fill out the form below and we'll get back to you as soon as possible.
                      </p>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                              Name *
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                              disabled={state.status === "loading"}
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                              Email *
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                              disabled={state.status === "loading"}
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="subject" className="block text-sm font-medium text-text mb-2">
                            Subject *
                          </label>
                          <input
                            type="text"
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            disabled={state.status === "loading"}
                          />
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                            Message *
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                            rows={6}
                            className="w-full px-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                            disabled={state.status === "loading"}
                          />
                        </div>

                        <Button
                          type="submit"
                          variant="cta"
                          size="lg"
                          loading={state.status === "loading"}
                          disabled={state.status === "loading"}
                          className="w-full"
                        >
                          {state.status === "loading" ? "Sending..." : "Send Message"}
                        </Button>

                        {/* Status Message */}
                        {state.message && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex items-center space-x-2 text-sm ${
                              state.status === "success" 
                                ? "text-success" 
                                : "text-error"
                            }`}
                          >
                            {state.status === "success" ? (
                              <CheckCircle className="h-4 w-4" />
                            ) : (
                              <AlertCircle className="h-4 w-4" />
                            )}
                            <span>{state.message}</span>
                          </motion.div>
                        )}
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Additional Info */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-8"
                >
                  <div>
                    <h3 className="text-2xl font-heading font-semibold text-text mb-4">
                      Why Contact Us?
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-success mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-text mb-1">Technical Support</h4>
                          <p className="text-text-muted text-sm">
                            Get help with certificate verification issues or technical problems.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-success mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-text mb-1">General Inquiries</h4>
                          <p className="text-text-muted text-sm">
                            Questions about our services, pricing, or partnership opportunities.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-success mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-text mb-1">Feedback</h4>
                          <p className="text-text-muted text-sm">
                            Share your thoughts on how we can improve our platform.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-panel p-6 rounded-xl">
                    <h4 className="font-heading font-semibold text-text mb-3">
                      Response Time
                    </h4>
                    <div className="space-y-2 text-sm text-text-muted">
                      <p>• Email: Within 24 hours</p>
                      <p>• Phone: Business hours (9 AM - 6 PM EST)</p>
                      <p>• WhatsApp: Usually within 2 hours</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
