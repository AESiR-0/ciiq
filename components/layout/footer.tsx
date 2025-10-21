import Link from "next/link";
import { Shield, Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "/blog" },
  ],
  services: [
    { name: "Verify Certificate", href: "/verify" },
    { name: "Certificate Verification", href: "/verify" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "enquiry@cyberinteliqventures.com",
    href: "mailto:enquiry@cyberinteliqventures.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 91725 31959",
    href: "tel:+919172531959",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Hinjewadi, Pune-57",
    href: "https://maps.google.com/?q=Hinjewadi+Pune+57",
  },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-primary/10">
      <Container>
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <span className="font-heading font-bold text-xl text-text">
                Cyber Intel IQ Ventures
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              Advancing Threat Intelligence and Blue Team skills through practical 
              cybersecurity education, training, and mentorship programs.
            </p>
            <div className="space-y-2">
              {contactInfo.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="flex items-center space-x-2 text-sm text-text-muted hover:text-primary transition-colors"
                >
                  <contact.icon className="h-4 w-4" />
                  <span>{contact.value}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading font-semibold text-text mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href as any}
                    className="text-sm text-text-muted hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-heading font-semibold text-text mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href as any}
                    className="text-sm text-text-muted hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-heading font-semibold text-text mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href as any}
                    className="text-sm text-text-muted hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} Cyber Intel IQ. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link
              href="/privacy"
              className="text-sm text-text-muted hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-text-muted hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
