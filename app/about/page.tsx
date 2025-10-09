import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Shield, Target, Users, Award, Globe, Lock } from "lucide-react";

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    bio: "Cybersecurity expert with 15+ years in the industry, former CISO at Fortune 500 companies.",
    image: "/team/sarah.jpg"
  },
  {
    name: "Michael Chen",
    role: "CTO",
    bio: "Technology leader specializing in secure systems architecture and blockchain verification.",
    image: "/team/michael.jpg"
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Head of Security",
    bio: "PhD in Cybersecurity, leading researcher in certificate verification and fraud detection.",
    image: "/team/emily.jpg"
  },
  {
    name: "David Kim",
    role: "Head of Operations",
    bio: "Operations expert with extensive experience in scaling verification systems globally.",
    image: "/team/david.jpg"
  }
];

const timeline = [
  {
    year: "2020",
    title: "Company Founded",
    description: "Cyber Intel IQ was founded with a vision to revolutionize certificate verification in cybersecurity."
  },
  {
    year: "2021",
    title: "First Major Partnership",
    description: "Partnered with leading cybersecurity organizations to establish verification standards."
  },
  {
    year: "2022",
    title: "Global Expansion",
    description: "Expanded operations to serve clients in over 150 countries worldwide."
  },
  {
    year: "2023",
    title: "AI Integration",
    description: "Integrated advanced AI and machine learning for enhanced fraud detection."
  },
  {
    year: "2024",
    title: "Industry Recognition",
    description: "Received multiple industry awards for innovation in certificate verification."
  }
];

const values = [
  {
    icon: Shield,
    title: "Security First",
    description: "We prioritize security in everything we do, ensuring the highest levels of protection for all data and transactions."
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in our services, continuously improving our platform and processes."
  },
  {
    icon: Users,
    title: "Trust",
    description: "We build trust through transparency, reliability, and consistent delivery of our services."
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "We believe in making cybersecurity more accessible and verifiable worldwide."
  }
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-bg to-surface/30">
          <Container>
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-6">
                About Cyber Intel IQ
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                We are the leading platform for cybersecurity certificate verification, 
                trusted by professionals and organizations worldwide to validate credentials 
                and ensure the integrity of the cybersecurity workforce.
              </p>
            </div>
          </Container>
        </Section>

        {/* Mission Section */}
        <Section id="mission">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-text">
                  Our Mission
                </h2>
                <p className="text-lg text-text-muted leading-relaxed">
                  To create a more secure digital world by providing reliable, 
                  instant, and globally recognized certificate verification services 
                  that help organizations validate the credentials of their cybersecurity workforce.
                </p>
                <p className="text-text-muted leading-relaxed">
                  We believe that trust in cybersecurity professionals starts with 
                  verifiable credentials. Our platform ensures that certificates 
                  are authentic, current, and recognized by industry standards.
                </p>
              </div>
              <div className="glass-panel p-8 rounded-2xl">
                <div className="space-y-6">
                  <div className="text-center">
                    <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold text-text mb-2">
                      Secure by Design
                    </h3>
                    <p className="text-text-muted text-sm">
                      Built with security as the foundation
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-heading font-bold text-primary mb-1">99.9%</div>
                      <div className="text-sm text-text-muted">Uptime</div>
                    </div>
                    <div>
                      <div className="text-2xl font-heading font-bold text-primary mb-1">50K+</div>
                      <div className="text-sm text-text-muted">Verified</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Values Section */}
        <Section id="values" className="bg-surface/30">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">
                Our Values
              </h2>
              <p className="text-lg text-text-muted max-w-3xl mx-auto">
                These core values guide everything we do and shape how we serve 
                our clients and the cybersecurity community.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={value.title} className="text-center hover:border-primary/30 transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div className="p-4 rounded-lg bg-primary/10">
                        <value.icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-text">
                      {value.title}
                    </h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-text-muted leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* Team Section */}
        <Section id="team">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">
                Our Team
              </h2>
              <p className="text-lg text-text-muted max-w-3xl mx-auto">
                Meet the experts behind Cyber Intel IQ, dedicated to advancing 
                cybersecurity verification and protecting digital infrastructure.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <Card key={member.name} className="text-center hover:border-primary/30 transition-all duration-300">
                  <CardHeader>
                    <div className="w-24 h-24 bg-surface rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Users className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-text">
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium">
                      {member.role}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* Timeline Section */}
        <Section id="timeline" className="bg-surface/30">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-text-muted max-w-3xl mx-auto">
                From our founding to becoming the industry leader in certificate verification.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={item.year} className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-heading font-bold text-lg">
                          {item.year}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-heading font-semibold text-text mb-2">
                        {item.title}
                      </h3>
                      <p className="text-text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
