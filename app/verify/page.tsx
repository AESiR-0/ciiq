"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Shield, CheckCircle, Clock, XCircle, Download, AlertCircle } from "lucide-react";

interface VerificationResult {
  status: "verified" | "pending" | "failed";
  details?: {
    id: string;
    name: string;
    course: string;
    issuedAt: string;
    certificateUrl?: string;
  };
  message?: string;
  eta?: string;
}

export default function Verify() {
  const [studentId, setStudentId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ studentId }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        status: "failed",
        message: "Network error. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-8 w-8 text-success" />;
      case "pending":
        return <Clock className="h-8 w-8 text-warning animate-pulse" />;
      case "failed":
        return <XCircle className="h-8 w-8 text-error" />;
      default:
        return <AlertCircle className="h-8 w-8 text-text-muted" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "border-success/20 bg-success/5";
      case "pending":
        return "border-warning/20 bg-warning/5";
      case "failed":
        return "border-error/20 bg-error/5";
      default:
        return "border-primary/20 bg-surface/50";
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
                <div className="flex justify-center mb-6">
                  <div className="p-4 rounded-full bg-primary/10">
                    <Shield className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-text">
                  Verify Certificate
                </h1>
                <p className="text-xl text-text-muted leading-relaxed">
                  Enter your certificate ID to verify its authenticity and download 
                  your certificate if valid.
                </p>
              </motion.div>
            </div>
          </Container>
        </Section>

        {/* Verification Form */}
        <Section>
          <Container>
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-heading font-semibold text-text text-center">
                    Certificate Verification
                  </h2>
                  <p className="text-text-muted text-center">
                    Enter your certificate ID to begin verification
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="studentId" className="block text-sm font-medium text-text mb-2">
                        Certificate ID
                      </label>
                      <input
                        type="text"
                        id="studentId"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="Enter your certificate ID (e.g., VER-2025-0001)"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        disabled={isLoading}
                      />
                      <p className="text-xs text-text-muted mt-2">
                        Your certificate ID can be found on your certificate or in your email confirmation.
                      </p>
                    </div>

                    <Button
                      type="submit"
                      variant="cta"
                      size="lg"
                      loading={isLoading}
                      disabled={!studentId || isLoading}
                      className="w-full"
                    >
                      {isLoading ? "Verifying..." : "Verify Certificate"}
                    </Button>
                  </form>

                  {/* Result Display */}
                  {result && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="mt-8"
                    >
                      <Card className={`${getStatusColor(result.status)}`}>
                        <CardContent className="p-6">
                          <div className="text-center space-y-4">
                            <div className="flex justify-center">
                              {getStatusIcon(result.status)}
                            </div>
                            
                            <div>
                              <h3 className="text-xl font-heading font-semibold text-text mb-2">
                                {result.status === "verified" && "Certificate Verified"}
                                {result.status === "pending" && "Verification Pending"}
                                {result.status === "failed" && "Verification Failed"}
                              </h3>
                              
                              {result.status === "verified" && result.details && (
                                <div className="space-y-4">
                                  <div className="bg-surface/50 rounded-lg p-4 space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-text-muted">Name:</span>
                                      <span className="text-text font-medium">{result.details.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-text-muted">Course:</span>
                                      <span className="text-text font-medium">{result.details.course}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-text-muted">Issued:</span>
                                      <span className="text-text font-medium">{result.details.issuedAt}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-text-muted">Certificate ID:</span>
                                      <span className="text-text font-medium">{result.details.id}</span>
                                    </div>
                                  </div>
                                  
                                  {result.details.certificateUrl && (
                                    <Button asChild variant="outline" size="lg" className="w-full">
                                      <a href={result.details.certificateUrl} target="_blank" rel="noopener noreferrer">
                                        <Download className="mr-2 h-4 w-4" />
                                        Download Certificate
                                      </a>
                                    </Button>
                                  )}
                                </div>
                              )}
                              
                              {result.status === "pending" && (
                                <div className="space-y-4">
                                  <p className="text-text-muted">
                                    Your certificate is currently under review. This process typically takes 1-2 business days.
                                  </p>
                                  {result.eta && (
                                    <p className="text-sm text-text-muted">
                                      Expected completion: {result.eta}
                                    </p>
                                  )}
                                </div>
                              )}
                              
                              {result.status === "failed" && (
                                <div className="space-y-4">
                                  <p className="text-text-muted">
                                    {result.message || "The certificate ID you entered is invalid or not found in our system."}
                                  </p>
                                  <div className="text-sm text-text-muted">
                                    <p>Please check that you have entered the correct certificate ID.</p>
                                    <p>If you continue to have issues, please contact our support team.</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </div>
          </Container>
        </Section>

        {/* Help Section */}
        <Section className="bg-surface/30">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-heading font-bold text-text mb-6">
                Need Help?
              </h2>
              <p className="text-lg text-text-muted mb-8">
                If you're having trouble verifying your certificate, we're here to help.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-text mb-2">
                      Common Issues
                    </h3>
                    <p className="text-text-muted text-sm">
                      Check our FAQ for solutions to common verification problems.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-text mb-2">
                      Contact Support
                    </h3>
                    <p className="text-text-muted text-sm">
                      Get personalized help from our support team.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-text mb-2">
                      Verify Another
                    </h3>
                    <p className="text-text-muted text-sm">
                      Verify additional certificates using the same process.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
