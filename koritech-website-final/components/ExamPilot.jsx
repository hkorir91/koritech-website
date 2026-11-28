import { ExternalLink, Compass } from "lucide-react";

// Links straight to ExamPilot's most searched pages, with the words teachers
// search for, so Google connects those searches with exampilot.co.ke
const LINKS = [
  { href: "https://exampilot.co.ke/grade-11-exams", label: "Grade 11 exams with marking schemes" },
  { href: "https://exampilot.co.ke/grade-11-opener-exams-term-1-2027", label: "Grade 11 opener exams Term 1 2027" },
  { href: "https://exampilot.co.ke/grade-10-exams", label: "Grade 10 CBE exams" },
  { href: "https://exampilot.co.ke/form-4-exams", label: "Form 4 KCSE exams" },
  { href: "https://exampilot.co.ke/schemes-of-work-generator", label: "Schemes of work generator" },
  { href: "https://exampilot.co.ke/papers", label: "Free sample exam papers" },
];

export default function ExamPilot() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-navy-100 bg-navy-50">
          <div className="flex flex-col items-start gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="margin-rule max-w-2xl">
              <p className="eyebrow mb-3">Featured Product</p>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <Compass size={22} />
                </span>
                <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  ExamPilot
                </h2>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-navy-700">
                ExamPilot is one of Koritech&apos;s digital education tools
                designed to help Kenyan teachers create exams, schemes, lesson
                plans, rubrics, projects, and ready Senior School resources.
              </p>
              <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm font-semibold text-navy-800 underline decoration-gold-400 underline-offset-4 hover:text-navy-900"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://exampilot.co.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy shrink-0"
            >
              Visit exampilot.co.ke <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
