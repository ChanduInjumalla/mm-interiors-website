import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import SectionHead from '../../components/SectionHead/SectionHead';
import CTASection from '../../components/CTA/CTASection';
import FAQSection from '../../components/FAQ/FAQSection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

/**
 * Bedroom
 * URL: /bedroom-interiors-hyderabad
 * H1: Bedroom Interior Design in Hyderabad
 * CTA: Explore Bedroom Interiors
 */
export default function BedroomPage() {
  const relatedPages = services.filter(s => ['master-bedroom', 'kids-room', 'wardrobes', 'home-office'].includes(s.id));
  const faqs = getFaqsByCategory('bedroom');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Bedroom' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Every Bedroom Serves a Different Purpose"
        image="/images/bedroom/bedroom-1.jpg"
        imageAlt="Bedroom interior design by MM Interiors Hyderabad"
      >
        <p>Not every bedroom is the same. A master bedroom needs generous wardrobes and a vanity. A guest bedroom needs compact storage and a clean layout. A second bedroom might double as a study. Each needs its own approach.</p>
        <p>We design bedrooms based on who uses them, how much storage is needed, and how the room connects to the rest of the home. Wardrobes, bed placement, lighting and ceiling are coordinated for each room.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Bedroom Design Services" />
          <div className="features">
            <div className="feature">
              <h3>Master Bedroom</h3>
              <p>Full wardrobe systems, vanity, bed wall design, lighting and ceiling for the primary bedroom.</p>
            </div>
            <div className="feature">
              <h3>Guest Bedroom</h3>
              <p>Compact storage, clean design and comfortable layout for guest rooms.</p>
            </div>
            <div className="feature">
              <h3>Kids Room</h3>
              <p>Safe, creative and flexible designs with study areas and durable materials.</p>
            </div>
            <div className="feature">
              <h3>Wardrobes</h3>
              <p>Custom wardrobe design for each bedroom based on storage requirements.</p>
            </div>
            <div className="feature">
              <h3>Study Corner</h3>
              <p>Integrated study desks and shelving for bedrooms that double as work spaces.</p>
            </div>
            <div className="feature">
              <h3>Lighting & Ceiling</h3>
              <p>Bedroom-specific lighting with warm tones and ceiling design.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Bedroom FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Plan Your Bedrooms"
        description="Tell us about the bedrooms in your home. We will design each one for its specific purpose."
        ctaText="Explore Bedroom Interiors"
      />
    </>
  );
}
