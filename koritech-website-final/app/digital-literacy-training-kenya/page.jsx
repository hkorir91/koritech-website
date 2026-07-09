import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Digital Literacy Training for Teachers & Schools in Kenya | Koritech",
  description:
    "Hands-on digital literacy training for Kenyan teachers and schools: computer skills, teacher productivity tools, AI tools for teachers, digital safety, and audio-visual classroom technology. On-site and online training across Kenya.",
  alternates: { canonical: "/digital-literacy-training-kenya" },
  openGraph: {
    title: "Digital Literacy Training for Teachers in Kenya | Koritech",
    description:
      "Hands-on training: computer skills, productivity tools, AI for teachers, digital safety and classroom technology.",
    url: "https://koritech.co.ke/digital-literacy-training-kenya",
  },
};

export default function DigitalLiteracyPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePage
          eyebrow="Digital Literacy Training · Kenya"
          h1="Digital Skills Training That"
          h1Gold="Teachers Actually Use"
          intro="Digital literacy is now a professional requirement for Kenyan teachers — from typing exams and managing records to using AI tools and delivering media-rich lessons. Koritech runs practical, hands-on training designed by educators, for educators, on-site at your school or online."
          serviceName="Digital Literacy Training in Kenya"
          ctaLabel="Book a Training Session"
          sections={[
            {
              h2: "Training built around real staffroom needs",
              paragraphs: [
                "Generic computer courses teach teachers things they never use. Our training starts from actual teacher tasks: preparing exams and schemes of work, managing marks and records, creating professional documents, communicating with parents, and finding quality teaching resources online.",
                "Sessions are hands-on from the first minute — every participant works on their own device or a school computer, producing real documents they will use in their teaching, not just watching demonstrations.",
              ],
            },
            {
              h2: "AI tools for teachers — used responsibly",
              paragraphs: [
                "AI is transforming how teachers prepare lessons, generate practice questions and differentiate materials for learners. We train teachers to use AI tools productively and responsibly: how to prompt effectively, verify curriculum alignment, adapt outputs to their learners, and maintain professional standards.",
                "We also cover digital safety for both teachers and learners: protecting personal data, recognising scams, managing school social media responsibly, and guiding learners on safe internet use.",
              ],
            },
            {
              h2: "Audio-visual and classroom technology integration",
              paragraphs: [
                "For schools investing in projectors, smart screens and digital content, we provide setup support and — more importantly — training on teaching with them. Research consistently shows audio-visual media improves learner engagement and understanding when integrated purposefully into lessons, and our training focuses on exactly that: practical, media-rich lesson delivery, not technology for its own sake.",
              ],
            },
          ]}
          benefits={[
            "Hands-on sessions built around real teacher tasks",
            "Teacher productivity: documents, records, exams, schemes",
            "AI tools for teachers — prompting, verification, ethics",
            "Digital safety for staff and learners",
            "Projector and smart-screen integration training",
            "On-site at your school or online, per-school or per-cluster",
          ]}
          faqs={[
            {
              q: "Do you train at our school or do teachers travel?",
              a: "We come to you. Most training happens on-site at your school, often during staff development days or holidays. We also run online sessions and can train clusters of neighbouring schools together to share costs.",
            },
            {
              q: "What levels do you cater for — some of our staff are complete beginners?",
              a: "We group participants by skill level, from absolute beginners learning basic computer operations to advanced users learning AI tools and digital assessment systems. Nobody is left behind and nobody is bored.",
            },
            {
              q: "Do teachers receive certificates?",
              a: "Yes. Participants receive certificates of completion from Koritech Learning Systems, useful for professional development records.",
            },
            {
              q: "Can training be combined with equipment setup?",
              a: "Yes. If your school is installing projectors or smart screens, we can handle the integration and train your staff in the same visit — technology only pays off when teachers are confident using it.",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
