import { site } from "@/config/site";
import { getSiteData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Why, Programs, Formats, HowToBook, Founder, Tutors, Testimonials, TermsFaq, Contact, Footer } from "@/components/Sections";

export const revalidate = 60; // perubahan dari halaman admin tampil maksimal ~1 menit

export default async function Home() {
  const data = await getSiteData();
  const ld = { "@context": "https://schema.org", "@type": "EducationalOrganization", name: site.name, description: site.description, slogan: site.tagline, founder: { "@type": "Person", name: "Rafif Izdihar Dinta" } };
  return (
    <>
      <Navbar />
      <main id="utama">
        <Hero /><Why /><Programs programs={data.programs} zones={data.zones} /><Formats /><HowToBook /><Founder /><Tutors tutors={data.tutors} /><Testimonials items={data.testimonials} /><TermsFaq /><Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
