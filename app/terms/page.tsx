import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Section className="bg-gradient-to-b from-bg to-surface/30">
          <Container>
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-6">
                Terms of Service
              </h1>
              <p className="text-xl text-text-muted">
                Last updated: January 15, 2024
              </p>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="max-w-4xl mx-auto prose prose-invert">
              <div className="space-y-8 text-text-muted leading-relaxed">
                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Agreement to Terms
                  </h2>
                  <p>
                    By accessing and using Cyber Intel IQ's certificate verification platform 
                    ("Service"), you agree to be bound by these Terms of Service ("Terms"). 
                    If you do not agree to these Terms, you may not use our Service.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Description of Service
                  </h2>
                  <p>
                    Cyber Intel IQ provides a secure platform for verifying cybersecurity 
                    certificates and credentials. Our Service includes:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Certificate verification and validation</li>
                    <li>Secure storage and retrieval of certificate data</li>
                    <li>API access for third-party integrations</li>
                    <li>Audit trails and compliance reporting</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    User Responsibilities
                  </h2>
                  <p>When using our Service, you agree to:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Provide accurate and complete information</li>
                    <li>Use the Service only for legitimate verification purposes</li>
                    <li>Comply with all applicable laws and regulations</li>
                    <li>Not attempt to circumvent security measures</li>
                    <li>Not use the Service for fraudulent or illegal activities</li>
                    <li>Maintain the confidentiality of your account credentials</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Prohibited Uses
                  </h2>
                  <p>You may not use our Service:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                    <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                    <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                    <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                    <li>To submit false or misleading information</li>
                    <li>To upload or transmit viruses or any other type of malicious code</li>
                    <li>To collect or track the personal information of others</li>
                    <li>To spam, phish, pharm, pretext, spider, crawl, or scrape</li>
                    <li>For any obscene or immoral purpose</li>
                    <li>To interfere with or circumvent the security features of the Service</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Intellectual Property Rights
                  </h2>
                  <p>
                    The Service and its original content, features, and functionality are and 
                    will remain the exclusive property of Cyber Intel IQ and its licensors. 
                    The Service is protected by copyright, trademark, and other laws. Our 
                    trademarks and trade dress may not be used in connection with any product 
                    or service without our prior written consent.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Privacy Policy
                  </h2>
                  <p>
                    Your privacy is important to us. Please review our Privacy Policy, which also 
                    governs your use of the Service, to understand our practices.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Service Availability
                  </h2>
                  <p>
                    We strive to maintain high service availability, but we do not guarantee 
                    uninterrupted access to the Service. We reserve the right to modify, suspend, 
                    or discontinue the Service at any time without notice.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Limitation of Liability
                  </h2>
                  <p>
                    In no event shall Cyber Intel IQ, nor its directors, employees, partners, 
                    agents, suppliers, or affiliates, be liable for any indirect, incidental, 
                    special, consequential, or punitive damages, including without limitation, 
                    loss of profits, data, use, goodwill, or other intangible losses, resulting 
                    from your use of the Service.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Disclaimer of Warranties
                  </h2>
                  <p>
                    The Service is provided on an "AS IS" and "AS AVAILABLE" basis. Cyber Intel IQ 
                    expressly disclaims all warranties of any kind, whether express or implied, 
                    including, but not limited to, the implied warranties of merchantability, 
                    fitness for a particular purpose, and non-infringement.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Indemnification
                  </h2>
                  <p>
                    You agree to defend, indemnify, and hold harmless Cyber Intel IQ and its 
                    licensee and licensors, and their employees, contractors, agents, officers 
                    and directors, from and against any and all claims, damages, obligations, 
                    losses, liabilities, costs or debt, and expenses (including but not limited 
                    to attorney's fees).
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Termination
                  </h2>
                  <p>
                    We may terminate or suspend your account and bar access to the Service 
                    immediately, without prior notice or liability, under our sole discretion, 
                    for any reason whatsoever and without limitation, including but not limited 
                    to a breach of the Terms.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Governing Law
                  </h2>
                  <p>
                    These Terms shall be interpreted and governed by the laws of the State of 
                    California, United States, without regard to its conflict of law provisions. 
                    Our failure to enforce any right or provision of these Terms will not be 
                    considered a waiver of those rights.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Changes to Terms
                  </h2>
                  <p>
                    We reserve the right, at our sole discretion, to modify or replace these 
                    Terms at any time. If a revision is material, we will provide at least 30 
                    days notice prior to any new terms taking effect.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Contact Information
                  </h2>
                  <p>
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="bg-surface/50 rounded-lg p-6 mt-4">
                    <p><strong>Email:</strong> legal@ciiq.com</p>
                    <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                    <p><strong>Address:</strong> 123 Cyber Street, Tech City, TC 12345</p>
                  </div>
                </section>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
