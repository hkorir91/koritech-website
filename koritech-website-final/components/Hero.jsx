import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-950 bg-ruled-paper pb-24 pt-40 sm:pb-32 sm:pt-48"
    >
      {/* Soft navy gradient depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-950" />
      {/* Gold glow behind the headline */}
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="margin-rule max-w-3xl">
          <p className="eyebrow-on-dark mb-5">
            Gilgil · Nakuru County · Serving Schools Across Kenya
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Modern Digital Solutions for Schools, Teachers and{" "}
            <span className="text-gold-400">Learning Institutions</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100">
            Koritech Learning Systems helps Kenyan schools improve learning,
            branding, assessment, digital literacy, and classroom technology
            through practical education technology solutions.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href="#services" className="btn-gold">
              Explore Our Services <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-outline-light">
              Request a School Website
            </a>
            <a href="#contact" className="btn-outline-light">
              <MessageCircle size={18} /> Contact Koritech
            </a>
          </div>

          <p className="mt-12 max-w-xl border-t border-navy-800 pt-6 text-sm text-navy-100/80">
            Websites · Branding · CBE &amp; CBC Support · Digital Literacy ·
            Audio-Visual Learning · Assessment Tools · School LMS
          </p>
        </div>
      </div>
    </section>
  );
}
