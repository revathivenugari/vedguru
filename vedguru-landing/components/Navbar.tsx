"use client";

import { useState, useEffect } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Courses", href: "#courses" },
  { label: "Our Gurus", href: "#gurus" },
  { label: "Articles", href: "#articles" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "navbar-scrolled" : "bg-transparent"
      )}
    >
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 no-underline"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--saffron), var(--gold))",
            }}
          >
            <BookOpen size={18} color="#fff" strokeWidth={2.5} />
          </div>
          <span
            className="font-display font-bold text-2xl tracking-tight"
            style={{ color: "var(--maroon)" }}
          >
            VedGuru
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="font-body text-sm font-medium transition-colors duration-200 bg-transparent border-none cursor-pointer"
                style={{ color: "var(--text-mid)" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--saffron)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--text-mid)")
                }
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a href="/auth/login" className="btn-outline" style={{ padding: "9px 20px", fontSize: "14px" }}>
            Login
          </a>
          <a href="/auth/register?role=shishya" className="btn-primary" style={{ padding: "9px 20px", fontSize: "14px" }}>
            Join as Student
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg border-none bg-transparent cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? (
            <X size={24} color="var(--maroon)" />
          ) : (
            <Menu size={24} color="var(--maroon)" />
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
        style={{ background: "rgba(253,250,244,0.98)", backdropFilter: "blur(12px)" }}
      >
        <div className="px-5 pb-6 pt-2 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left font-body text-base font-medium py-2 border-b bg-transparent border-none cursor-pointer"
              style={{
                color: "var(--text-mid)",
                borderBottomColor: "var(--border-gold)",
              }}
            >
              {link.label}
            </button>
          ))}
          <div className="flex flex-col gap-3 pt-2">
            <a href="/auth/login" className="btn-outline text-center" onClick={() => setOpen(false)}>
              Login
            </a>
            <a href="/auth/register?role=shishya" className="btn-primary text-center justify-center" onClick={() => setOpen(false)}>
              Join as Student
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
