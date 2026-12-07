import Sidebar from "@/components/Sidebar";
import About from "@/components/About";
import Experience from "@/components/Experience";
import WorkingWith from "@/components/WorkingWith";
import Building from "@/components/Building";
import Mentorship from "@/components/Mentorship";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ContourField from "@/components/ContourField";
import { socialLinks } from "@/data/socialLinks";

const SITE_URL = "https://alexfrankcodes.com";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Alex Frank",
    url: SITE_URL,
    image: `${SITE_URL}/img/pro.png`,
    jobTitle: "Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: "Southwest Airlines",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Jose",
      addressRegion: "CA",
      addressCountry: "US",
    },
    sameAs: socialLinks
      .filter((link) => link.href.startsWith("http"))
      .map((link) => link.href),
  };

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <ContourField />
      {/* Below the two-column layout everything shares one 36rem measure. */}
      <div className="mx-auto max-w-[39rem] px-6 lg:max-w-page lg:px-16">
        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
          <Sidebar />
          <div className="lg:pt-[var(--column-pad)]">
            <main id="content">
              <About />
              <Experience />
              <WorkingWith />
              <Building />
              <Mentorship />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
