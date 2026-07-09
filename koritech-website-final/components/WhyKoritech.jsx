import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    title: "Understands Kenyan schools",
    text: "We know MoE requirements, KICD expectations, term pressures and how decisions are actually made in Kenyan schools.",
  },
  {
    title: "Teacher-centered solutions",
    text: "Everything we build is designed to reduce teacher workload, not add to it.",
  },
  {
    title: "Modern, professional designs",
    text: "Clean, premium design work that makes your school look as serious as it is.",
  },
  {
    title: "CBE-aware systems",
    text: "Our resources and tools are built around Competency-Based Education and the Senior School structure.",
  },
  {
    title: "Affordable and scalable",
    text: "Honest pricing for public and private schools, with packages that grow as your school grows.",
  },
  {
    title: "Practical digital transformation",
    text: "No jargon, no over-promising — realistic steps your school can adopt this term.",
  },
  {
    title: "Strong branding support",
    text: "From your logo to your admission posters, we help your school build a public image parents trust.",
  },
  {
    title: "Training and support included",
    text: "We train your staff and stay available after delivery, so nothing gathers dust.",
  },
];

export default function WhyKoritech() {
  return (
    <section id="why-koritech" className="bg-navy-950 bg-ruled-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="margin-rule max-w-2xl">
          <p className="eyebrow-on-dark mb-4">Why Choose Koritech</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            A partner that knows the classroom and the code
          </h2>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex gap-4">
              <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-gold-400" />
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {reason.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-100/85">
                  {reason.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
