"use client";

import { BookOpen, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Learn: [
    { label: "Sandhyavandanam", href: "#courses" },
    { label: "Sanskrit Pronunciation", href: "#courses" },
    { label: "Daily Rituals", href: "#courses" },
    { label: "Mantra Chanting", href: "#courses" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Our Gurus", href: "#gurus" },
    { label: "Blog & Articles", href: "#articles" },
    { label: "Contact", href: "mailto:hello@vedguru.in" },
  ],
  Support: [
    { label: "FAQ", href: "#faq" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

const socialIcons = [
  {
    label: "Instagram",
    href: "#",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "#",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #1A0A0A 0%, #0D0505 100%)",
        color: "rgba(255,255,255,0.7)",
        borderTop: "1px solid rgba(201,148,26,0.2)",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 py-16">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand col */}
          <div className="md:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, var(--saffron), var(--gold))",
                }}
              >
                <BookOpen size={18} color="#fff" strokeWidth={2.5} />
              </div>
              <span
                className="font-display font-bold text-2xl"
                style={{ color: "#fff" }}
              >
                VedGuru
              </span>
            </div>

            <p
              className="font-body text-sm leading-relaxed mb-6"
              style={{ color: "rgba(255,255,255,0.55)", maxWidth: "260px" }}
            >
              Bringing authentic Vedic knowledge to every home — one live session at a time.
            </p>

            {/* Contact */}
            <div className="flex flex-col gap-2.5 mb-6">
              {[
                { icon: <Mail size={14} />, text: "hello@vedguru.in" },
                { icon: <Phone size={14} />, text: "+91 98765 43210" },
                { icon: <MapPin size={14} />, text: "Bengaluru, Karnataka, India" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 font-body text-sm"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  <span style={{ color: "var(--gold-light)" }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              {socialIcons.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    color: "rgba(255,255,255,0.6)",
                    border: "1px solid rgba(201,148,26,0.2)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--saffron)";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)";
                  }}
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4
                className="font-body font-semibold text-sm mb-4 uppercase tracking-wider"
                style={{ color: "var(--gold-light)" }}
              >
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5 list-none m-0 p-0">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-sm transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "var(--gold-light)")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)")
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App store badges */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8 border-t border-b"
          style={{ borderColor: "rgba(201,148,26,0.15)" }}
        >
          <p
            className="font-display text-lg"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            The VedGuru app is coming soon.
          </p>
          <div className="flex gap-3">
            {/* App Store badge */}
            <a
              href="#"
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderColor: "rgba(201,148,26,0.25)",
                color: "#fff",
                textDecoration: "none",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "var(--gold)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "rgba(201,148,26,0.25)")
              }
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <p style={{ fontSize: "9px", opacity: 0.7, lineHeight: 1 }}>
                  Download on the
                </p>
                <p
                  className="font-body font-semibold"
                  style={{ fontSize: "14px", lineHeight: 1.3 }}
                >
                  App Store
                </p>
              </div>
            </a>

            {/* Play Store badge */}
            <a
              href="#"
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderColor: "rgba(201,148,26,0.25)",
                color: "#fff",
                textDecoration: "none",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "var(--gold)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "rgba(201,148,26,0.25)")
              }
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76a2 2 0 0 0 2.05-.22l11.67-6.74-2.6-2.6L3.18 23.76zM20.08 10.01L16.8 8.15 13.93 11l2.87 2.87 3.28-1.86a1.99 1.99 0 0 0 0-3.48v-.52zM2 1.88a2 2 0 0 0-.18.87v18.5a2 2 0 0 0 .18.87l.09.08 10.37-10.37v-.24L2.09 1.8 2 1.88zm12.26 10.98l-2.6 2.6-8.48-4.9 8.48-4.9 2.6 2.6-2.6 2.6z" />
              </svg>
              <div className="text-left">
                <p style={{ fontSize: "9px", opacity: 0.7, lineHeight: 1 }}>
                  Get it on
                </p>
                <p
                  className="font-body font-semibold"
                  style={{ fontSize: "14px", lineHeight: 1.3 }}
                >
                  Google Play
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8">
          <p
            className="font-body text-sm"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            © {new Date().getFullYear()} VedGuru. All rights reserved.
          </p>
          <p
            className="font-body text-sm"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Made with 🙏 for the Vedic community
          </p>
        </div>
      </div>
    </footer>
  );
}
