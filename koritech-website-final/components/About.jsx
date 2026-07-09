import { School, Users, Layers } from "lucide-react";

const pillars = [
  {
    icon: School,
    title: "Built for Kenyan schools",
    text: "We work within the realities of Kenyan schools — CBE transition, Senior School pathways, term calendars, budgets, and the day-to-day pressure teachers actually face.",
  },
  {
    icon: Users,
    title: "Made by educators",
    text: "Koritech is led by practising educators. Every website, resource and tool we build is shaped by real classroom and staffroom experience, not guesswork.",
  },
  {
    icon: Layers,
    title: "Practical, not complicated",
    text: "We keep our solutions simple enough for any school to adopt: clear systems, honest pricing, training included, and support that continues after delivery.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="margin-rule">
            <p className="eyebrow mb-4">About Koritech</p>
            <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              An education technology company that understands the Kenyan
              classroom
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy-700">
              Koritech Learning Systems is a Kenyan education technology
              company based in Gilgil, Nakuru County. We help schools
              modernise how they teach, assess, communicate and present
              themselves — through professional school websites, strong
              branding, CBE-aligned digital resources, digital literacy
              training, and classroom technology integration.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-navy-700">
              As schools move deeper into Competency-Based Education and the
              Senior School structure, the gap between digitally prepared
              schools and everyone else is widening. Our work is to close that
              gap — practically and affordably.
            </p>
          </div>

          <div className="grid content-center gap-5">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="card flex gap-5 !p-5 sm:!p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <pillar.icon size={22} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-700">
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
