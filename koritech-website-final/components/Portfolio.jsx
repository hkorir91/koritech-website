import Link from "next/link";
import {
  Globe,
  Palette,
  FileStack,
  MonitorSmartphone,
  Projector,
  Compass,
  Library,
  Wrench,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    icon: Globe,
    tag: "Web",
    title: "School Website Systems",
    text: "Multi-page school websites with pathways, departments, news, downloads and admin dashboards.",
  },
  {
    icon: Palette,
    tag: "Branding",
    title: "School Branding Packages",
    text: "Logos, admission posters, banners and full identity packages for schools across Nakuru and beyond.",
  },
  {
    icon: FileStack,
    tag: "CBE",
    title: "CBE Resource Templates",
    text: "Schemes of work, rubrics, projects and assessment templates aligned to the Senior School structure.",
  },
  {
    icon: MonitorSmartphone,
    tag: "Training",
    title: "Digital Literacy Training",
    text: "Teacher and learner training on productivity tools, AI for teachers, digital safety and platforms.",
  },
  {
    icon: Projector,
    tag: "AV",
    title: "Audio-Visual Learning Support",
    text: "Projector and smart-screen integration with teacher training on media-rich lesson delivery.",
  },
  {
    icon: Compass,
    tag: "Product",
    title: "ExamPilot Education Tool",
    text: "A digital tool helping Kenyan teachers generate exams, schemes, lesson plans and rubrics.",
  },
  {
    icon: Library,
    tag: "Resources",
    title: "Academic Resource Library",
    text: "Branded question bank series and revision resources across core Senior School subjects.",
  },
  {
    icon: Wrench,
    tag: "Tools",
    title: "Teacher Productivity Tools",
    text: "CV builders, document templates and time-saving tools built around real staffroom needs.",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-navy-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="margin-rule max-w-2xl">
          <p className="eyebrow mb-4">Projects &amp; Portfolio</p>
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            Work we do for schools and teachers
          </h2>
          <p className="mt-4 text-lg text-navy-700">
            Want to see what your school&apos;s website could look like? View a
            live sample built by Koritech.
          </p>
          <Link href="/sample-school" className="btn-navy mt-6">
            View Sample School Website <ExternalLink size={16} />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <div key={project.title} className="card">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <project.icon size={20} />
                </span>
                <span className="rounded-full border border-gold-500/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-600">
                  {project.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy-900">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-700">
                {project.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
