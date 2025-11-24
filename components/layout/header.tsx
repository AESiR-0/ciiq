"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GlossaryModal } from "@/components/ui/glossary-modal";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Programs", href: "/blog" },
  { name: "Verify Certificate", href: "/verify" },
  { name: "Contact Us", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const pathname = usePathname();

  // Handle Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setGlossaryOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-primary/10 animate-slide-down">
      <Container>
        <nav className="flex items-center justify-between h-16" aria-label="Main navigation">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group animate-bounce-in">
            <Shield className="h-8 w-8 text-primary group-hover:text-cta transition-colors animate-rotate-slow" />
              <span className="font-heading font-bold text-xl text-text group-hover:animate-wiggle">
                Cyber Intel IQ Ventures
              </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href as any}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href
                    ? "text-primary"
                    : "text-text-muted"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Search & CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setGlossaryOpen(true)}
              className="flex items-center space-x-2 text-text-muted hover:text-primary"
              aria-label="Search glossary"
            >
              <Search className="h-4 w-4" />
              <span className="hidden lg:inline">Search Glossary</span>
              <kbd className="hidden lg:inline-flex items-center px-2 py-1 text-xs font-mono bg-surface border border-primary/20 rounded">
                Ctrl K
              </kbd>
            </Button>
            <Button asChild variant="cta" size="sm">
              <Link href="/verify">Verify Now</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">Open main menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </Button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden border-t border-primary/10 py-4"
            role="menu"
          >
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href as any}
                  className={cn(
                    "text-base font-medium transition-colors hover:text-primary",
                    pathname === item.href
                      ? "text-primary"
                      : "text-text-muted"
                  )}
                  role="menuitem"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setGlossaryOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 text-text-muted hover:text-primary"
              >
                <Search className="h-4 w-4" />
                <span>Search Glossary</span>
              </Button>
              <Button asChild variant="cta" size="sm" className="w-full">
                <Link href="/verify">Verify Now</Link>
              </Button>
            </div>
          </div>
        )}
      </Container>

      {/* Glossary Modal */}
      <GlossaryModal
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />
    </header>
  );
}
