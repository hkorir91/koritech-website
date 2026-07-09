import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "CBE & CBC Digital Support for Kenyan Schools | Koritech",
  description:
    "CBE and CBC digital support for Kenyan schools: Senior School pathway resources, Grade 10–12 materials, schemes of work, lesson plans, rubrics, projects and assessment tools aligned to KICD curriculum designs.",
  alternates: { canonical: "/cbe-digital-support-kenya" },
  openGraph: {
    title: "CBE & CBC Digital Support for Kenyan Schools | Koritech",
    description:
      "Senior School pathway resources, schemes of work, rubrics, projects and assessment tools aligned to KICD curriculum designs.",
    url: "https://koritech.co.ke/cbe-digital-support-kenya",
  },
};

export default function CbeSupportPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePage
          eyebrow="CBE & CBC Digital Support · Kenya"
          h1="CBE Support That Reduces"
          h1Gold="Teacher Workload"
          intro="The transition to Competency-Based Education has multiplied teacher paperwork: new schemes of work, lesson plans, rubrics, projects and assessment records for every learning area. Koritech provides KICD-aligned digital resources and tools that give Kenyan teachers their evenings back."
          serviceName="CBE and CBC Digital Support in Kenya"
          ctaLabel="Get CBE Support"
          sections={[
            {
              h2: "The Senior School transition is a documentation mountain",
              paragraphs: [
                "Grade 10 marked the start of Senior School, and with it came new curriculum designs, new learning areas across the STEM, Social Sciences and Arts & Sports Science pathways, and a new assessment culture built on rubrics, projects and evidence — not just end-of-term exams.",
                "Most schools are navigating this with limited guidance and even less time. Teachers are expected to produce professional CBE documentation while still teaching full loads. That is exactly the gap Koritech fills.",
              ],
            },
            {
              h2: "KICD-aligned resources for Grades 10–12",
              paragraphs: [
                "We provide schemes of work aligned to current KICD curriculum designs, lesson plan templates, assessment rubrics, learner project guides, and question banks across core and pathway subjects — from Applied Sciences and Technical Studies to Humanities and Business Studies.",
                "Through our platform ExamPilot, teachers can also generate exams, schemes of work, lesson plans, rubrics and projects digitally, with outputs formatted for printing and professional records. It is built specifically for the Kenyan CBC Senior School structure.",
              ],
            },
            {
              h2: "Support for whole schools, not just individual teachers",
              paragraphs: [
                "For schools, we offer department-level packages: standardised documentation templates across all learning areas, training for Heads of Department on CBE assessment expectations, and digital systems for storing and retrieving learner evidence. The goal is a school where CBE compliance is systematic, not a scramble before every assessment window.",
              ],
            },
          ]}
          benefits={[
            "Schemes of work aligned to current KICD curriculum designs",
            "Lesson plan, rubric and project templates for Grades 10–12",
            "Question banks across core and pathway subjects",
            "ExamPilot access for digital exam and document generation",
            "HOD and teacher training on CBE assessment",
            "Whole-school documentation systems and support",
          ]}
          faqs={[
            {
              q: "Are your resources aligned to KICD curriculum designs?",
              a: "Yes. Our resources are developed against the current KICD curriculum designs for Senior School, and we update materials as designs and assessment guidelines evolve.",
            },
            {
              q: "Which pathways and subjects do you cover?",
              a: "We cover core subjects and a growing range of pathway subjects across STEM (including Applied Sciences and Technical Studies), Social Sciences and Arts & Sports Science. Ask us about your specific subject combination.",
            },
            {
              q: "What is ExamPilot?",
              a: "ExamPilot (exampilot.co.ke) is Koritech's digital platform that helps Kenyan teachers generate exams, schemes of work, lesson plans, rubrics and projects for CBC Senior School — saving hours of manual document preparation every term.",
            },
            {
              q: "Do you train teachers on CBE assessment?",
              a: "Yes. We run practical training sessions for teachers and Heads of Department on rubrics, project-based assessment and CBE documentation — on-site or online.",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
