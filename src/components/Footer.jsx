import { FaEnvelope, FaLinkedin, FaPhone } from "react-icons/fa";

export default function Footer() {
  // Keep the year dynamic so it never goes stale.
  const year = new Date().getFullYear();

  // Centralize links so the footer stays easy to maintain.
  const quickLinks = [
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
    { label: "Resume (PDF)", href: "/resume.pdf" },
  ];

  const contactLinks = [
    {
      label: "Email",
      href: "mailto:shajerzaidi6@gmail.com",
      icon: <FaEnvelope aria-hidden="true" />,
    },
    {
      label: "Phone",
      href: "tel:+917860704583",
      icon: <FaPhone aria-hidden="true" />,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/shajer-zaidi",
      icon: <FaLinkedin aria-hidden="true" />,
      external: true,
    },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-white/10">
      {/* Subtle background treatment to avoid a “flat bar” look */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* Top row: brand + navigation */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand block */}
          <div className="max-w-md">
            <a
              href="#"
              className="inline-flex items-center gap-2 font-semibold text-white tracking-tight hover:text-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70 rounded"
              aria-label="Back to top"
            >
              Shajer Zaidi
            </a>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              Digital Marketing • Performance Ads • Growth Strategy
            </p>
          </div>

          {/* Footer navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <nav aria-label="Footer navigation">
              <h3 className="text-xs font-semibold tracking-wider text-gray-300 uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70 rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sm:col-span-2">
              <h3 className="text-xs font-semibold tracking-wider text-gray-300 uppercase">
                Get in touch
              </h3>

              {/* Icon links: compact, modern, and easy to scan */}
              <div className="mt-4 flex flex-wrap gap-3">
                {contactLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 hover:text-white hover:border-purple-500/30 hover:bg-purple-500/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70"
                    aria-label={item.label}
                  >
                    <span className="text-purple-300">{item.icon}</span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row: legal + small print */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            © {year} Shajer Zaidi. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Built for clarity, speed, and measurable growth.
          </p>
        </div>
      </div>
    </footer>
  );
}
