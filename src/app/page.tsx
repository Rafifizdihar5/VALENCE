import { site } from "@/config/site";
import { DevBanner } from "@/components/Booking";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Why, Programs, Formats, HowToBook, Founder, Testimonials, TermsFaq, Contact, Footer } from "@/components/Sections";

export default function Home() {
  const ld = { "@context": "https://schema.org", "@type": "EducationalOrganization", name: site.name, description: site.description, slogan: site.tagline, founder: { "@type": "Person", name: "Rafif Izdihar Dinta" } };
  return (
    <>
      <DevBanner />
      <Navbar />
      <main id="utama">
        <Hero /><Why /><Programs /><Formats /><HowToBook /><Founder /><Testimonials /><TermsFaq /><Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
