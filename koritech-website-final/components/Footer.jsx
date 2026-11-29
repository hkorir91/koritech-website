import Link from "next/link";

const serviceLinks = [
  { href: "/school-website-development-kenya", label: "School Website Development" },
  { href: "/school-branding-kenya", label: "School Branding" },
  { href: "/cbe-digital-support-kenya", label: "CBE & CBC Digital Support" },
  { href: "/digital-literacy-training-kenya", label: "Digital Literacy Training" },
];

const quickLinks = [
  { href: "/#about", label: "About Koritech" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/sample-school", label: "Sample School Website" },
  { href: "/#contact", label: "Contact Us" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-800 bg-navy-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="inline-flex rounded-lg bg-white px-3 py-1.5">
              <img
                src="/logo-full.png"
                alt="Koritech Learning Systems"
                width={640}
                height={323}
                loading="lazy"
                className="h-14 w-auto"
              />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-navy-100/70">
              Building Digital Learning Systems for Modern Schools. Based in
              Nairobi CBD — serving schools across Kenya.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-100/80 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-100/80 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://exampilot.co.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-navy-100/80 transition-colors hover:text-gold-400"
                >
                  ExamPilot — exampilot.co.ke
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-100/80">
              <li>Nairobi CBD, Kenya</li>
              <li>
                <a href="tel:+254786578372" className="transition-colors hover:text-gold-400">
                  Call: 0786 578 372
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@koritech.co.ke"
                  className="transition-colors hover:text-gold-400"
                >
                  info@koritech.co.ke
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/254786578372"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-400"
                >
                  WhatsApp: 0786 578 372
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-navy-800/60 pt-6 text-center text-xs text-navy-100/60">
          © {year} Koritech Learning Systems. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
