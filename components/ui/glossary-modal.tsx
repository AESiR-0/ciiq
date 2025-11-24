"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, BookOpen } from "lucide-react";

interface GlossaryTerm {
  term: string;
  description: string;
}

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlossaryModal({ isOpen, onClose }: GlossaryModalProps) {
  const [glossary, setGlossary] = useState<GlossaryTerm[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load glossary from CSV
  useEffect(() => {
    if (isOpen) {
      fetch("/glossary.csv")
        .then((res) => res.text())
        .then((text) => {
          const lines = text.split("\n").filter((line) => line.trim());
          const terms: GlossaryTerm[] = lines.map((line) => {
            // Improved CSV parsing that handles quoted strings with commas
            let term = "";
            let description = "";
            let inQuotes = false;
            let currentField = "";
            let fieldIndex = 0;

            for (let i = 0; i < line.length; i++) {
              const char = line[i];
              const nextChar = line[i + 1];

              if (char === '"') {
                if (inQuotes && nextChar === '"') {
                  // Escaped quote
                  currentField += '"';
                  i++; // Skip next quote
                } else {
                  // Toggle quote state
                  inQuotes = !inQuotes;
                }
              } else if (char === "," && !inQuotes) {
                // Field separator
                if (fieldIndex === 0) {
                  term = currentField.trim();
                  fieldIndex = 1;
                  currentField = "";
                }
              } else {
                currentField += char;
              }
            }

            // Set the last field as description
            if (fieldIndex === 0) {
              // No comma found, treat entire line as term
              term = currentField.trim();
              description = "";
            } else {
              description = currentField.trim();
            }

            return {
              term: term.replace(/^"|"$/g, ""), // Remove surrounding quotes
              description: description.replace(/^"|"$/g, ""), // Remove surrounding quotes
            };
          }).filter((item) => item.term && item.description); // Filter out invalid entries
          setGlossary(terms);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("Failed to load glossary:", err);
          setIsLoading(false);
        });
    }
  }, [isOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Filter glossary based on search query
  const filteredGlossary = glossary.filter((item) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.term.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-bg backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 md:pt-24"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-panel w-full max-w-3xl max-h-[80vh] flex flex-col animate-scale-in">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-primary/10">
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-heading font-bold text-text">
                    Cybersecurity Glossary
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-surface/50 transition-colors text-text-muted hover:text-text"
                  aria-label="Close glossary"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Search Input */}
              <div className="p-6 border-b border-primary/10">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-muted" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search glossary terms... (Ctrl+K to close)"
                    className="w-full pl-12 pr-4 py-3 bg-surface/50 border border-primary/20 rounded-lg text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded hover:bg-surface/50 transition-colors"
                    >
                      <X className="h-4 w-4 text-text-muted" />
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <p className="mt-2 text-sm text-text-muted">
                    {filteredGlossary.length} result{filteredGlossary.length !== 1 ? "s" : ""} found
                  </p>
                )}
              </div>

              {/* Glossary List */}
              <div className="flex-1 overflow-y-auto p-6">
                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : filteredGlossary.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-text-muted">
                      {searchQuery
                        ? "No terms found matching your search."
                        : "No glossary terms available."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredGlossary.map((item, index) => (
                      <motion.div
                        key={`${item.term}-${index}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.02 }}
                        className="p-4 rounded-lg bg-surface/30 border border-primary/10 hover:border-primary/30 hover:bg-surface/50 transition-all"
                      >
                        <h3 className="font-heading font-semibold text-lg text-primary mb-2">
                          {item.term}
                        </h3>
                        <p className="text-text-muted leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-primary/10 flex items-center justify-between text-sm text-text-muted">
                <span>Press Ctrl+K or Esc to close</span>
                <span>{glossary.length} total terms</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

