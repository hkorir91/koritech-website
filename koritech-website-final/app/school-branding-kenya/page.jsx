import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "School Branding in Kenya | Logos, Posters & Identity | Koritech",
  description:
    "Professional school branding in Kenya: school logos, admission posters, banners, letterheads, certificates, school profiles and social media graphics. Build a public image parents trust. Serving schools across Kenya.",
  alternates: { canonical: "/school-branding-kenya" },
  openGraph: {
    title: "School Branding in Kenya | Koritech Learning Systems",
    description:
      "School logos, admission posters, banners, letterheads and full identity packages for Kenyan schools.",
    url: "https://koritech.co.ke/school-branding-kenya",
  },
};

export default function SchoolBrandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePage
          eyebrow="School Branding · Kenya"
          h1="School Branding That Makes"
          h1Gold="Parents Take Notice"
          intro="A school's image shapes its enrolment. Koritech designs professional school logos, admission posters, banners, certificates, letterheads and complete identity packages that make Kenyan schools look as serious as they are — and help them compete for learners in the Senior School era."
          serviceName="School Branding in Kenya"
          ctaLabel="Request a Branding Package"
          sections={[
            {
              h2: "Why school branding matters more under CBE",
              paragraphs: [
                "With learners and parents now choosing Senior Schools by pathway, schools are competing for enrolment in a way they never had to before. The schools that look professional — a clean badge, consistent posters, a smart admission pack — win trust before a parent ever steps through the gate.",
                "Branding is not decoration. It is how your community judges your standards. A blurry logo on a faded banner says one thing about a school; a crisp, consistent identity across your signage, documents and social media says another.",
              ],
            },
            {
              h2: "What our school branding packages include",
              paragraphs: [
                "Depending on your needs, a Koritech branding package can include: a redesigned or refreshed school logo and badge, admission and open-day posters, academic and motivational banners, certificate and award designs, official letterheads, a professional school profile or prospectus, and ready-to-post social media graphics for your school's Facebook and WhatsApp channels.",
                "Everything is delivered in both print-ready and digital formats, so your printer in town and your social media page use the exact same identity.",
              ],
            },
            {
              h2: "Designed by people who understand schools",
              paragraphs: [
                "Because Koritech is led by practising educators, our designs respect what school communities value — academic seriousness, discipline, faith and vision statements, house systems and pathway identities — while giving everything a clean, modern finish that photographs well and prints well.",
              ],
            },
          ]}
          benefits={[
            "School logo and badge design or professional refresh",
            "Admission posters, open-day flyers and banners",
            "Letterheads, certificates and official document templates",
            "Professional school profile / prospectus design",
            "Social media graphics for Facebook and WhatsApp",
            "Print-ready and digital formats delivered together",
          ]}
          faqs={[
            {
              q: "Can you redesign our existing school badge without losing its meaning?",
              a: "Yes. Most schools want their badge refreshed, not replaced — keeping the symbols, motto and colours their community recognises while making it crisp, scalable and print-ready. That is our most common branding request.",
            },
            {
              q: "Do you design admission posters for Form One / Grade 10 intake?",
              a: "Yes. Admission season posters and banners for Grade 10 Senior School intake are one of our core products, designed to highlight your pathways, results and facilities.",
            },
            {
              q: "What formats will we receive our designs in?",
              a: "You receive print-ready files (high-resolution PDF/PNG) for your local printer plus digital versions sized for WhatsApp, Facebook and your school website.",
            },
            {
              q: "Can branding be combined with a school website?",
              a: "Absolutely — and it works best that way. Many schools take a combined package so the website, posters and documents share one consistent identity.",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
