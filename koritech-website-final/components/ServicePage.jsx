import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

/*
  Shared template for SEO service landing pages.
  Each page passes structured content; this renders the layout and
  injects FAQPage + Service JSON-LD structured data.
*/

export default function ServicePage({
  eyebrow,
  h1,
  h1Gold,
  intro,
  sections,
  benefits,
  faqs,
  ctaLabel,
  serviceName,
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    provider: {
      "@type": "ProfessionalService",
      name: "Koritech Learning Systems",
      url: "https://koritech.co.ke",
    },
    areaServed: "Kenya",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-navy-950 bg-ruled-paper pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-navy-100 transition-colors hover:text-gold-400"
          >
            <ArrowLeft size={16} /> Back to Koritech Home
          </Link>
          <div className="margin-rule max-w-3xl">
            <p className="eyebrow-on-dark mb-4">{eyebrow}</p>
            <h1 className="font-display text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl">
              {h1} <span className="text-gold-400">{h1Gold}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100">
              {intro}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/#contact" className="btn-gold">
                {ctaLabel} <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/254786578372"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            <div className="space-y-10 lg:col-span-2">
              {sections.map((s) => (
                <div key={s.h2} className="margin-rule">
                  <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    {s.h2}
                  </h2>
                  {s.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="mt-4 text-lg leading-relaxed text-navy-700"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Benefits sidebar */}
            <aside className="h-fit rounded-2xl border border-navy-100 bg-navy-50 p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-navy-900">
                What you get
              </h2>
              <ul className="mt-5 space-y-4">
                {benefits.map((b) => (
                  <li key={b} className="flex gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-gold-600"
                    />
                    <span className="text-sm leading-relaxed text-navy-700">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
              <Link href="/#contact" className="btn-navy mt-8 w-full">
                Request a Quote <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-navy-50 bg-ruled-paper-light py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="margin-rule max-w-2xl">
            <p className="eyebrow mb-4">Frequently Asked Questions</p>
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Questions schools ask us
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q} className="card">
                <h3 className="font-display text-base font-bold text-navy-900">
                  {f.q}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy-700">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy-950 bg-ruled-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-100/90">
            Tell us about your school and we&apos;ll respond quickly — we speak
            teacher.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/#contact" className="btn-gold">
              {ctaLabel} <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/254786578372"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
