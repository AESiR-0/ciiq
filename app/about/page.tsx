import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Shield, Target, Users, Globe } from "lucide-react";

const team = [
  {
    name: "Rishika Desai",
    role: "Co-Founder & CEO",
    bio: "Cybersecurity expert and content creator known for engaging CTI training and mentorship programs. Founder of RishSec brand.",
    image: "/team/rishika.jpg"
  },
  {
    name: "Training Team",
    role: "Cyber Analyst Instructors",
    bio: "Experienced cybersecurity professionals with hands-on experience in threat intelligence, SOC analysis, and incident response.",
    image: "/team/training.jpg"
  },
  {
    name: "Mentorship Team",
    role: "Career Coaches",
    bio: "Industry veterans providing personalized guidance for career development in cybersecurity and threat intelligence.",
    image: "/team/mentorship.jpg"
  },
  {
    name: "Academic Partners",
    role: "College Program Coordinators",
    bio: "Educational specialists working with higher education institutions to deliver comprehensive cybersecurity programs.",
    image: "/team/academic.jpg"
  }
];

const timeline = [
  {
    year: "2025",
    title: "Company Founded",
    description: "Cyber Intel IQ Ventures was co-founded by Rishika Desai to bridge the gap between cybersecurity education and real-world job readiness."
  },
  {
    year: "2025",
    title: "RishSec Integration",
    description: "The well-recognized personal brand RishSec, representing Rishika Desai's cybersecurity content and training, was fully integrated into CIIQ."
  },
  {
    year: "2025",
    title: "Program Launch",
    description: "Launched the Cyber Analyst Kickstarter Program with 6 hands-on sessions covering Threat Intelligence basics and real-world analysis."
  },
  {
    year: "2025",
    title: "Mentorship Expansion",
    description: "Expanded career mentorship programs for students, career switchers, and early professionals with personalized roadmaps."
  },
  {
    year: "2025",
    title: "College Partnerships",
    description: "Established semester-long cybersecurity coaching programs for higher education institutions with practical skills training."
  }
];

const values = [
  {
    icon: Shield,
    title: "Practical Learning",
    description: "We focus on hands-on, real-world cybersecurity skills that prepare students for actual job requirements and industry challenges."
  },
  {
    icon: Target,
    title: "Accessible Education",
    description: "We make cybersecurity education affordable and actionable for small businesses, aspiring professionals, and non-technical individuals."
  },
  {
    icon: Users,
    title: "Mentorship Focus",
    description: "We provide personalized guidance and career roadmaps to help students navigate their cybersecurity career journey successfully."
  },
  {
    icon: Globe,
    title: "Threat Intelligence",
    description: "We specialize in advancing Threat Intelligence and Blue Team skills through practical training and real-world scenarios."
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
                About Cyber Intel IQ Ventures
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                We are a cybersecurity training and intelligence company, focused on advancing 
                Threat Intelligence and Blue Team skills for students, professionals, and 
                early-stage businesses.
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
                  To bridge the gap between cybersecurity education, cyber awareness, and real-world 
                  job readiness, especially for those often overlooked: small businesses, aspiring 
                  professionals, and non-technical individuals.
                </p>
                <p className="text-text-muted leading-relaxed">
                  We aim to train, track, and transform future defenders through practical threat 
                  intelligence education and affordable intelligence-driven services.
                </p>
              </div>
              <div className="glass-panel p-8 rounded-2xl">
                <div className="space-y-6">
                  <div className="text-center">
                    <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold text-text mb-2">
                      Training Excellence
                    </h3>
                    <p className="text-text-muted text-sm">
                      Practical skills for real-world cybersecurity
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-heading font-bold text-primary mb-1">6</div>
                      <div className="text-sm text-text-muted">Sessions</div>
                    </div>
                    <div>
                      <div className="text-2xl font-heading font-bold text-primary mb-1">500+</div>
                      <div className="text-sm text-text-muted">Students</div>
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
              {values.map((value) => (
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
              {team.map((member) => (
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
                {timeline.map((item) => (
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
