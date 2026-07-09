import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "School Website Development in Kenya | Koritech Learning Systems",
  description:
    "Professional school website design and development in Kenya. Modern, mobile-friendly websites for primary, junior and senior schools — with pathways, news, downloads, galleries and training included. Serving Nakuru and all of Kenya.",
  alternates: { canonical: "/school-website-development-kenya" },
  openGraph: {
    title: "School Website Development in Kenya | Koritech",
    description:
      "Modern, mobile-friendly school websites for Kenyan schools — pathways, news, downloads, galleries and staff training included.",
    url: "https://koritech.co.ke/school-website-development-kenya",
  },
};

export default function SchoolWebsitePage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePage
          eyebrow="School Website Development · Kenya"
          h1="Professional School Websites"
          h1Gold="for Kenyan Schools"
          intro="Your school's website is the first thing parents, sponsors and the Ministry see. Koritech builds modern, mobile-friendly school websites that raise your school's profile, improve communication with parents, and showcase your pathways, results and achievements — at prices Kenyan schools can actually afford."
          serviceName="School Website Development in Kenya"
          ctaLabel="Request a School Website"
          sections={[
            {
              h2: "Why every Kenyan school needs a proper website in 2026",
              paragraphs: [
                "Parents now research schools on their phones before they ever visit the gate. Under the Competency-Based Education structure, Grade 9 learners and their parents are actively comparing Senior Schools — their pathways, facilities, performance and values — and schools without an online presence simply do not make the shortlist.",
                "A professional website also simplifies day-to-day communication: admission information, fee structures, term dates, newsletters, downloads and announcements all live in one place instead of circulating through WhatsApp screenshots.",
              ],
            },
            {
              h2: "What a Koritech school website includes",
              paragraphs: [
                "Every site we build is mobile-first, because that is how your parents will view it. Standard pages include Home, About Us, Administration, Academics and Pathways, Departments, Admissions, News and Events, Gallery, Downloads and Contact — with a design built around your school colours, badge and motto.",
                "We handle everything technical: domain registration (yourschool.sc.ke or .co.ke), hosting setup, professional school email, and search engine optimisation so your school appears when parents search for schools in your area. We then train your staff to update news and photos themselves.",
              ],
            },
            {
              h2: "Built by educators who understand Kenyan schools",
              paragraphs: [
                "Koritech is led by practising Kenyan educators. We know what a Board of Management wants to see, what the Ministry expects, how school decisions and budgets actually work, and what parents look for. That classroom-level understanding is built into every website we deliver — see our live sample school website to experience it yourself.",
              ],
            },
          ]}
          benefits={[
            "Mobile-friendly, modern design in your school's colours",
            "All essential pages: pathways, admissions, news, gallery, downloads",
            "Domain, hosting and professional school email set up for you",
            "Search engine optimisation for your school's name and location",
            "Staff training so your team can update content themselves",
            "Ongoing support after launch — we don't disappear",
          ]}
          faqs={[
            {
              q: "How much does a school website cost in Kenya?",
              a: "It depends on the size and features your school needs. Koritech offers honest, transparent packages sized for public and private schools, with options that grow as your school grows. Contact us for a quote — we respond quickly.",
            },
            {
              q: "How long does it take to build a school website?",
              a: "A standard school website is typically ready within 2 to 4 weeks, depending on how quickly the school provides content such as photos, staff lists and admission details. We can also work with what you have and improve it over time.",
            },
            {
              q: "Can our teachers update the website themselves?",
              a: "Yes. We build sites your staff can manage — posting news, uploading photos and updating downloads — and we include hands-on training as part of every project.",
            },
            {
              q: "Do you build websites for schools outside Nakuru County?",
              a: "Yes. Koritech is based in Gilgil, Nakuru County, but we build and support school websites across all of Kenya. Most of the process can be handled remotely via phone, email and WhatsApp.",
            },
            {
              q: "Can you register a .sc.ke domain for our school?",
              a: "Yes. We handle the full registration of school domains (.sc.ke, .ac.ke or .co.ke), hosting and professional email addresses as part of the website package.",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
