import { ExternalLink, Compass } from "lucide-react";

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
            </div>
            <a
              href="https://www.exampilot.co.ke"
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
