import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Section className="bg-gradient-to-b from-bg to-surface/30">
          <Container>
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-6">
                Privacy Policy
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
                    Introduction
                  </h2>
                  <p>
                    Cyber Intel IQ ("we," "our," or "us") is committed to protecting your privacy. 
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                    information when you use our certificate verification platform and related services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Information We Collect
                  </h2>
                  <h3 className="text-xl font-heading font-semibold text-text mb-3">
                    Personal Information
                  </h3>
                  <p>
                    We may collect personal information that you provide directly to us, including:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Name and contact information (email address, phone number)</li>
                    <li>Certificate verification requests and related data</li>
                    <li>Account credentials and authentication information</li>
                    <li>Communication preferences and newsletter subscriptions</li>
                  </ul>

                  <h3 className="text-xl font-heading font-semibold text-text mb-3 mt-6">
                    Automatically Collected Information
                  </h3>
                  <p>
                    We automatically collect certain information when you use our services:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>IP address and device information</li>
                    <li>Browser type and version</li>
                    <li>Usage patterns and interaction data</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    How We Use Your Information
                  </h2>
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Provide and maintain our certificate verification services</li>
                    <li>Process verification requests and maintain audit trails</li>
                    <li>Communicate with you about our services</li>
                    <li>Improve our platform and develop new features</li>
                    <li>Ensure security and prevent fraud</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Information Sharing and Disclosure
                  </h2>
                  <p>
                    We do not sell, trade, or otherwise transfer your personal information to third 
                    parties without your consent, except in the following circumstances:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>With service providers who assist us in operating our platform</li>
                    <li>When required by law or to protect our rights</li>
                    <li>In connection with a business transfer or acquisition</li>
                    <li>With your explicit consent</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Data Security
                  </h2>
                  <p>
                    We implement appropriate technical and organizational measures to protect your 
                    personal information against unauthorized access, alteration, disclosure, or 
                    destruction. This includes:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Encryption of data in transit and at rest</li>
                    <li>Regular security assessments and updates</li>
                    <li>Access controls and authentication measures</li>
                    <li>Employee training on data protection</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Your Rights
                  </h2>
                  <p>Depending on your location, you may have the following rights:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Access to your personal information</li>
                    <li>Correction of inaccurate data</li>
                    <li>Deletion of your personal information</li>
                    <li>Portability of your data</li>
                    <li>Objection to certain processing activities</li>
                    <li>Withdrawal of consent</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Cookies and Tracking Technologies
                  </h2>
                  <p>
                    We use cookies and similar technologies to enhance your experience, analyze 
                    usage patterns, and provide personalized content. You can control cookie 
                    settings through your browser preferences.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    International Data Transfers
                  </h2>
                  <p>
                    Your information may be transferred to and processed in countries other than 
                    your own. We ensure appropriate safeguards are in place to protect your data 
                    in accordance with applicable privacy laws.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Children's Privacy
                  </h2>
                  <p>
                    Our services are not intended for individuals under the age of 16. We do not 
                    knowingly collect personal information from children under 16.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Changes to This Privacy Policy
                  </h2>
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of 
                    any material changes by posting the new Privacy Policy on this page and 
                    updating the "Last updated" date.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Contact Us
                  </h2>
                  <p>
                    If you have any questions about this Privacy Policy or our data practices, 
                    please contact us at:
                  </p>
                  <div className="bg-surface/50 rounded-lg p-6 mt-4">
                    <p><strong>Email:</strong> privacy@ciiq.com</p>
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
