import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://koritech.co.ke"),
  title: "School Websites & Digital Solutions for Kenyan Schools | Koritech",
  description:
    "Koritech Learning Systems provides school website development, school branding, CBE support, digital literacy training, audio-visual integration, assessment tools, and education technology solutions for Kenyan schools.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Koritech Learning Systems",
    "school website development Kenya",
    "school branding Kenya",
    "CBE support Kenya",
    "CBC digital tools",
    "digital literacy training Kenya",
    "audio visual integration in schools",
    "education technology Kenya",
    "school LMS Kenya",
    "teacher digital tools",
    "Senior School resources Kenya",
  ],
  openGraph: {
    title: "School Websites & Digital Solutions for Kenyan Schools | Koritech",
    description:
      "School websites, school branding, CBE digital support, digital literacy training, audio-visual integration and assessment tools for Kenyan schools.",
    url: "https://koritech.co.ke",
    siteName: "Koritech Learning Systems",
    locale: "en_KE",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Koritech Learning Systems",
    url: "https://koritech.co.ke",
    email: "info@koritech.co.ke",
    telephone: "+254786578372",
    description:
      "Education technology company providing school website development, school branding, CBE digital support, digital literacy training, audio-visual integration and assessment tools for Kenyan schools.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressRegion: "Nairobi County",
      addressCountry: "KE",
    },
    areaServed: "Kenya",
    logo: "https://koritech.co.ke/logo.png",
    image: "https://koritech.co.ke/logo.png",
    sameAs: ["https://exampilot.co.ke"],
    knowsAbout: [
      "School website development",
      "School branding",
      "Competency-Based Education",
      "Digital literacy training",
      "Education technology",
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-white text-navy-900 antialiased">{children}</body>
    </html>
  );
}
