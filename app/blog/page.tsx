import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";

// Mock blog posts data
const blogPosts = [
  {
    id: "1",
    title: "The Future of Cybersecurity Certification",
    excerpt: "Exploring how emerging technologies are reshaping the landscape of cybersecurity education and certification programs.",
    content: "Full article content...",
    author: "Sarah Johnson",
    publishedAt: "2024-01-15",
    readTime: "5 min read",
    tags: ["Cybersecurity", "Certification", "Future"],
    image: "/blog/cybersecurity-future.jpg",
    slug: "future-of-cybersecurity-certification"
  },
  {
    id: "2",
    title: "Best Practices for Certificate Verification",
    excerpt: "Learn about the essential security measures and verification processes that ensure certificate authenticity in today's digital world.",
    content: "Full article content...",
    author: "Michael Chen",
    publishedAt: "2024-01-10",
    readTime: "7 min read",
    tags: ["Verification", "Security", "Best Practices"],
    image: "/blog/verification-best-practices.jpg",
    slug: "best-practices-certificate-verification"
  },
  {
    id: "3",
    title: "Understanding Certificate Fraud Prevention",
    excerpt: "A comprehensive guide to identifying and preventing certificate fraud, including common attack vectors and protective measures.",
    content: "Full article content...",
    author: "Dr. Emily Rodriguez",
    publishedAt: "2024-01-05",
    readTime: "8 min read",
    tags: ["Fraud Prevention", "Security", "Education"],
    image: "/blog/fraud-prevention.jpg",
    slug: "understanding-certificate-fraud-prevention"
  },
  {
    id: "4",
    title: "Industry Trends in Cybersecurity Education",
    excerpt: "An analysis of current trends in cybersecurity education and how they're shaping the future of professional development.",
    content: "Full article content...",
    author: "David Kim",
    publishedAt: "2024-01-01",
    readTime: "6 min read",
    tags: ["Education", "Trends", "Industry"],
    image: "/blog/education-trends.jpg",
    slug: "industry-trends-cybersecurity-education"
  },
  {
    id: "5",
    title: "Building Trust in Digital Credentials",
    excerpt: "How organizations can establish and maintain trust in their digital credential systems through proper verification processes.",
    content: "Full article content...",
    author: "Sarah Johnson",
    publishedAt: "2023-12-28",
    readTime: "9 min read",
    tags: ["Trust", "Digital Credentials", "Verification"],
    image: "/blog/digital-trust.jpg",
    slug: "building-trust-digital-credentials"
  },
  {
    id: "6",
    title: "The Role of AI in Certificate Verification",
    excerpt: "Exploring how artificial intelligence and machine learning are revolutionizing certificate verification and fraud detection.",
    content: "Full article content...",
    author: "Michael Chen",
    publishedAt: "2023-12-20",
    readTime: "7 min read",
    tags: ["AI", "Machine Learning", "Verification"],
    image: "/blog/ai-verification.jpg",
    slug: "role-ai-certificate-verification"
  }
];

const categories = [
  "All",
  "Cybersecurity",
  "Verification",
  "Education",
  "Security",
  "Industry Trends"
];

export default function Blog() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-bg to-surface/30">
          <Container>
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-6">
                Blog & Newsletter
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                Stay updated with the latest insights, trends, and best practices 
                in cybersecurity certification and verification.
              </p>
            </div>
          </Container>
        </Section>

        {/* Search and Filter */}
        <Section>
          <Container>
            <div className="max-w-4xl mx-auto mb-12">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
                    <input
                      type="text"
                      placeholder="Search articles..."
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={category === "All" ? "primary" : "ghost"}
                      size="sm"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Blog Posts Grid */}
        <Section className="bg-surface/30">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card key={post.id} className="hover:border-primary/30 transition-all duration-300 group">
                  <CardHeader className="p-0">
                    <div className="aspect-video bg-surface/50 rounded-t-xl flex items-center justify-center">
                      <div className="text-text-muted text-sm">Featured Image</div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <h3 className="text-xl font-heading font-semibold text-text group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-text-muted text-sm leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-text-muted">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <span>By {post.author}</span>
                      </div>
                      
                      <Button asChild variant="ghost" size="sm" className="group/btn">
                        <Link href={`/blog/${post.slug}`}>
                          Read More
                          <ArrowRight className="ml-2 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </Container>
        </Section>

        {/* Newsletter CTA */}
        <Section>
          <Container>
            <div className="max-w-4xl mx-auto">
              <Card className="text-center">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-heading font-bold text-text mb-4">
                    Stay Updated
                  </h2>
                  <p className="text-text-muted mb-6">
                    Subscribe to our newsletter for the latest cybersecurity insights, 
                    certification updates, and industry news delivered to your inbox.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-3 rounded-lg bg-surface border border-primary/20 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                    <Button variant="cta" size="lg">
                      Subscribe
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
