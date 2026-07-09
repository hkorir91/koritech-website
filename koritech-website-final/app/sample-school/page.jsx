import Link from "next/link";
import {
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  Trophy,
  Users,
  FlaskConical,
  Landmark,
  Music,
  Newspaper,
  Download,
  ArrowRight,
  ArrowLeft,
  Calendar,
} from "lucide-react";

export const metadata = {
  title: "Mwangaza Hills Senior School | Sample School Website by Koritech",
  description:
    "A sample premium school website by Koritech Learning Systems — showing what your school's website can look like: pathways, news, gallery, downloads and more.",
};

/*
  SAMPLE SCHOOL WEBSITE — demo page.
  A fictional school (Mwangaza Hills Senior School) styled like a premium
  WordPress education theme, so Koritech can show prospective schools a
  live example. Uses its own green/amber palette so it reads as a separate
  school brand, distinct from Koritech's navy/gold.
*/

const g = {
  dark: "#0B3D2E",
  darker: "#072A20",
  amber: "#E8A93C",
  cream: "#F7F4EC",
};

const stats = [
  { icon: Users, value: "1,240", label: "Learners" },
  { icon: GraduationCap, value: "68", label: "Teachers" },
  { icon: Trophy, value: "Top 5", label: "Sub-County KCSE 2025" },
  { icon: BookOpen, value: "3", label: "CBC Pathways" },
];

const pathways = [
  {
    icon: FlaskConical,
    title: "STEM Pathway",
    text: "Pure Sciences, Applied Sciences and Technical Studies with modern laboratories and hands-on projects.",
  },
  {
    icon: Landmark,
    title: "Social Sciences Pathway",
    text: "Humanities, Business Studies and Languages preparing learners for law, leadership and enterprise.",
  },
  {
    icon: Music,
    title: "Arts & Sports Science",
    text: "Performing arts, visual arts and sports science with dedicated coaches and studio spaces.",
  },
];

const news = [
  {
    date: "28 Jun 2026",
    title: "Form of the Future: Grade 11 STEM learners win county science fair",
    text: "Our robotics team took first place with a solar-powered irrigation prototype built in the school lab.",
  },
  {
    date: "15 Jun 2026",
    title: "Mid-year parents' academic day announced",
    text: "Parents are invited on 18 July for academic progress meetings with pathway heads and class teachers.",
  },
  {
    date: "02 Jun 2026",
    title: "New library wing officially opened",
    text: "The 200-seat library and digital resource centre is now open to all learners from 7am to 6pm.",
  },
];

const gallery = [
  { label: "Science Laboratory", from: "#0B3D2E", to: "#1E6B50" },
  { label: "Sports Day 2026", from: "#8A5A00", to: "#E8A93C" },
  { label: "School Assembly", from: "#123B5C", to: "#2E7DA6" },
  { label: "Music Festival", from: "#5C1230", to: "#A63A5E" },
  { label: "Library & ICT Centre", from: "#3A2E5C", to: "#6B5AA6" },
  { label: "Agriculture Project", from: "#2E5C12", to: "#6BA63A" },
];

const downloads = [
  "2026 Term 3 Fee Structure",
  "Grade 10 Admission Form",
  "School Rules & Regulations",
  "2026 Academic Calendar",
];

export default function SampleSchoolPage() {
  return (
    <div className="font-body" style={{ backgroundColor: g.cream }}>
      {/* Demo banner */}
      <div className="bg-brand-red px-4 py-2.5 text-center text-xs font-semibold text-white">
        SAMPLE WEBSITE — This is a demo school site by Koritech Learning
        Systems.{" "}
        <Link href="/#contact" className="underline underline-offset-2">
          Request one for your school →
        </Link>
      </div>

      {/* Top info bar */}
      <div
        className="hidden items-center justify-between px-4 py-2 text-xs text-white/90 sm:flex sm:px-8"
        style={{ backgroundColor: g.darker }}
      >
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <Phone size={13} /> 0700 000 000
          </span>
          <span className="flex items-center gap-1.5">
            <Mail size={13} /> info@mwangazahills.sc.ke
          </span>
        </div>
        <span className="flex items-center gap-1.5">
          <MapPin size={13} /> Gilgil, Nakuru County
        </span>
      </div>

      {/* School navbar */}
      <header
        className="sticky top-0 z-40 shadow-lg"
        style={{ backgroundColor: g.dark }}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full font-display text-lg font-extrabold"
              style={{ backgroundColor: g.amber, color: g.darker }}
            >
              MH
            </span>
            <div className="leading-tight">
              <p className="font-display text-base font-bold text-white sm:text-lg">
                Mwangaza Hills Senior School
              </p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/70">
                Knowledge · Character · Service
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-7 text-sm font-medium text-white/90 lg:flex">
            {["Home", "About", "Pathways", "News", "Gallery", "Downloads", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#school-${item.toLowerCase()}`}
                  className="transition-colors hover:text-[#E8A93C]"
                >
                  {item}
                </a>
              )
            )}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        id="school-home"
        className="relative overflow-hidden py-24 sm:py-32"
        style={{
          background: `linear-gradient(135deg, ${g.darker} 0%, ${g.dark} 55%, #14523D 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(232,169,60,0.18)" }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <p
            className="mb-4 text-xs font-semibold uppercase tracking-[0.24em]"
            style={{ color: g.amber }}
          >
            Admissions Open · Grade 10 Intake 2027
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Nurturing Competence, Character and{" "}
            <span style={{ color: g.amber }}>Bright Futures</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Mwangaza Hills Senior School is a centre of academic excellence in
            Nakuru County, offering all three CBC Senior School pathways with
            modern facilities and a dedicated teaching team.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#school-pathways"
              className="btn font-semibold"
              style={{ backgroundColor: g.amber, color: g.darker }}
            >
              Explore Pathways <ArrowRight size={18} />
            </a>
            <a
              href="#school-downloads"
              className="btn border border-white/40 font-semibold text-white hover:border-[#E8A93C] hover:text-[#E8A93C]"
            >
              Download Admission Form
            </a>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-black/10 shadow-2xl lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 bg-white p-6">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: g.cream, color: g.dark }}
              >
                <stat.icon size={22} />
              </span>
              <div>
                <p className="font-display text-2xl font-extrabold" style={{ color: g.dark }}>
                  {stat.value}
                </p>
                <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About + principal's message */}
      <section id="school-about" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]"
              style={{ color: "#8A5A00" }}
            >
              About Our School
            </p>
            <h2
              className="font-display text-3xl font-bold sm:text-4xl"
              style={{ color: g.dark }}
            >
              A community where every learner finds their pathway
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-700">
              Founded in 1978, Mwangaza Hills has grown into one of Nakuru
              County&apos;s most respected senior schools. We combine strong
              academic tradition with modern, competency-based learning —
              preparing learners not just for examinations, but for life.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              Our learners choose from all three CBC pathways, supported by
              well-equipped laboratories, a modern library, sports facilities
              and a caring boarding environment.
            </p>
          </div>
          <div
            className="rounded-2xl p-8 text-white sm:p-10"
            style={{ backgroundColor: g.dark }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-[0.24em]"
              style={{ color: g.amber }}
            >
              Principal&apos;s Message
            </p>
            <p className="mt-5 text-lg leading-relaxed text-white/90">
              &ldquo;At Mwangaza Hills, we believe every child carries a light.
              Our work — as teachers, parents and mentors — is to help that
              light shine. We welcome you to a school where discipline,
              curiosity and kindness walk together.&rdquo;
            </p>
            <div className="mt-7 flex items-center gap-4">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full font-display font-bold"
                style={{ backgroundColor: g.amber, color: g.darker }}
              >
                JW
              </span>
              <div>
                <p className="font-semibold">Mrs. Jane Wanjiru</p>
                <p className="text-sm text-white/70">Principal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section id="school-pathways" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]"
            style={{ color: "#8A5A00" }}
          >
            Senior School Pathways
          </p>
          <h2
            className="max-w-2xl font-display text-3xl font-bold sm:text-4xl"
            style={{ color: g.dark }}
          >
            Three pathways. One promise: excellence.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pathways.map((pathway) => (
              <div
                key={pathway.title}
                className="group rounded-2xl border border-neutral-200 p-8 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                style={{ backgroundColor: g.cream }}
              >
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-xl text-white transition-colors"
                  style={{ backgroundColor: g.dark }}
                >
                  <pathway.icon size={26} />
                </span>
                <h3
                  className="mt-6 font-display text-xl font-bold"
                  style={{ color: g.dark }}
                >
                  {pathway.title}
                </h3>
                <p className="mt-3 leading-relaxed text-neutral-700">
                  {pathway.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section id="school-news" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p
                className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]"
                style={{ color: "#8A5A00" }}
              >
                News &amp; Events
              </p>
              <h2
                className="font-display text-3xl font-bold sm:text-4xl"
                style={{ color: g.dark }}
              >
                Latest from Mwangaza Hills
              </h2>
            </div>
            <Newspaper size={40} className="hidden shrink-0 sm:block" style={{ color: g.amber }} />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {news.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  <Calendar size={14} style={{ color: g.amber }} /> {item.date}
                </p>
                <h3
                  className="mt-4 font-display text-lg font-bold leading-snug"
                  style={{ color: g.dark }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-700">
                  {item.text}
                </p>
                <span
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: g.dark }}
                >
                  Read more <ArrowRight size={15} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="school-gallery" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]"
            style={{ color: "#8A5A00" }}
          >
            School Gallery
          </p>
          <h2
            className="font-display text-3xl font-bold sm:text-4xl"
            style={{ color: g.dark }}
          >
            Life at Mwangaza Hills
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((item) => (
              <div
                key={item.label}
                className="flex aspect-[4/3] items-end rounded-xl p-4 transition-transform duration-200 hover:scale-[1.02]"
                style={{
                  background: `linear-gradient(150deg, ${item.from}, ${item.to})`,
                }}
              >
                <span className="rounded-md bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-neutral-500">
            On your school&apos;s real website, these become your actual photos.
          </p>
        </div>
      </section>

      {/* Downloads */}
      <section id="school-downloads" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div
            className="rounded-2xl p-8 sm:p-12"
            style={{ backgroundColor: g.dark }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-[0.24em]"
              style={{ color: g.amber }}
            >
              Downloads
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              Important documents for parents and learners
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {downloads.map((doc) => (
                <div
                  key={doc}
                  className="flex items-center justify-between gap-4 rounded-xl bg-white/10 px-5 py-4 text-white transition-colors hover:bg-white/15"
                >
                  <span className="text-sm font-medium">{doc}</span>
                  <Download size={18} style={{ color: g.amber }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* School footer + Koritech credit */}
      <footer
        id="school-contact"
        className="py-12 text-white"
        style={{ backgroundColor: g.darker }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="font-display text-lg font-bold">
                Mwangaza Hills Senior School
              </p>
              <p className="mt-2 text-sm text-white/70">
                Knowledge · Character · Service
              </p>
            </div>
            <div className="text-sm text-white/80">
              <p className="flex items-center gap-2">
                <MapPin size={15} style={{ color: g.amber }} /> P.O. Box 000, Gilgil, Nakuru County
              </p>
              <p className="mt-2 flex items-center gap-2">
                <Phone size={15} style={{ color: g.amber }} /> 0700 000 000
              </p>
              <p className="mt-2 flex items-center gap-2">
                <Mail size={15} style={{ color: g.amber }} /> info@mwangazahills.sc.ke
              </p>
            </div>
            <div className="text-sm text-white/70 sm:text-right">
              <p>© 2026 Mwangaza Hills Senior School (Demo)</p>
              <p className="mt-2">
                Website by{" "}
                <Link
                  href="/"
                  className="font-semibold underline underline-offset-2"
                  style={{ color: g.amber }}
                >
                  Koritech Learning Systems
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold"
              style={{ color: g.amber }}
            >
              <ArrowLeft size={16} /> Back to Koritech Learning Systems
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
