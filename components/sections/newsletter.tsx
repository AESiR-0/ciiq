"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface NewsletterState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<NewsletterState>({
    status: "idle",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ status: "loading", message: "" });

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setState({ 
          status: "success", 
          message: "Thank you for subscribing! Check your email for confirmation." 
        });
        setEmail("");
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
    <Section id="newsletter" className="bg-surface/30">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">
              Stay Updated with Cyber Intel IQ Ventures
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Get the latest news, training updates, and insights about 
              cybersecurity career development and threat intelligence delivered to your inbox.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Mail className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-heading font-semibold text-text">
                  Newsletter Signup
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      disabled={state.status === "loading"}
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    loading={state.status === "loading"}
                    disabled={!email || state.status === "loading"}
                    className="sm:w-auto"
                  >
                    Subscribe
                  </Button>
                </div>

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

                <p className="text-xs text-text-muted">
                  By subscribing, you agree to our Privacy Policy. 
                  You can unsubscribe at any time.
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Section>
  );
}
