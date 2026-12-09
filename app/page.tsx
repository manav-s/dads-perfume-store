import { HeroSection } from "@/components/hero-section";
import { GallerySection } from "@/components/gallery-section";
import { ReviewsSection } from "@/components/reviews-section";
import { FaqSection, faqs } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { faqJsonLd, JsonLd } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <HeroSection />
      <GallerySection />
      <ReviewsSection />
      <ContactSection />
      <FaqSection />
    </>
  );
}
