import Link from "next/link";
import {
  Globe,
  Palette,
  BookOpenCheck,
  MonitorSmartphone,
  Projector,
  FileCheck2,
  GraduationCap,
  Library,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    href: "/school-website-development-kenya",
    title: "School Website Development",
    text: "Modern, responsive school websites with pages for Home, About, Administration, Departments, Pathways, Gallery, News, Downloads and Contact — built to lift your school's visibility, communication and public image.",
  },
  {
    icon: Palette,
    href: "/school-branding-kenya",
    title: "School Branding",
    text: "Logos, admission posters, academic banners, certificates, letterheads, school profiles, social media graphics and event branding — a complete professional identity your community can be proud of.",
  },
  {
    icon: BookOpenCheck,
    href: "/cbe-digital-support-kenya",
    title: "CBE & CBC Digital Support",
    text: "Digital tools and templates for Senior School pathways, Grade 10–12 resources, assessment preparation, rubrics, projects, schemes of work, lesson planning and CBE-aligned academic documentation.",
  },
  {
    icon: MonitorSmartphone,
    href: "/digital-literacy-training-kenya",
    title: "Digital Literacy Training",
    text: "Hands-on training for teachers and learners: basic computer skills, teacher productivity tools, AI tools for teachers, online resources, digital safety, education platforms and document preparation.",
  },
  {
    icon: Projector,
    title: "Audio-Visual Integration",
    text: "Support for projectors, smart screens, video lessons, digital presentations and interactive classroom content — plus teacher training on integrating media into everyday lesson delivery.",
  },
  {
    icon: FileCheck2,
    title: "Digital Assessment Tools",
    text: "Tools for exam generation, marking schemes, lesson plans, schemes of work, rubrics, projects, school forms, CVs and academic resource libraries that save teachers real time.",
  },
  {
    icon: GraduationCap,
    title: "Learning Management Systems",
    text: "Online learning platforms where teachers upload notes, share assignments, give and mark exams, give feedback, manage holiday learning and support learners remotely.",
  },
  {
    icon: Library,
    title: "Academic Resource Development",
    text: "Professionally designed, KICD-aware academic resources: question banks, revision series, subject guides and printable materials tailored to your school's subjects and pathways.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-navy-50 bg-ruled-paper-light py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="margin-rule max-w-2xl">
          <p className="eyebrow mb-4">Our Services</p>
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            Everything a modern school needs to go digital
          </h2>
          <p className="mt-4 text-lg text-navy-700">
            From your public image to your classrooms and staffroom — one
            partner for the full journey.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const inner = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                  <service.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-700">
                  {service.text}
                </p>
                {service.href && (
                  <p className="mt-4 text-sm font-semibold text-gold-600 group-hover:text-navy-900">
                    Learn more &rarr;
                  </p>
                )}
              </>
            );
            return service.href ? (
              <Link key={service.title} href={service.href} className="card group">
                {inner}
              </Link>
            ) : (
              <div key={service.title} className="card group">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
