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
 * undefined
 * URL: /false-ceiling-design-hyderabad
 * H1: False Ceiling Designers in Hyderabad
 * CTA: Get Ceiling Consultation
 */
export default function FalseCeilingPage() {
  const relatedPages = services.filter(s => ['lighting', 'living-room', 'bedroom', 'modular-kitchen'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'False Ceiling' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Ceilings That Define Your Rooms"
        image="/images/false-ceiling/false-ceiling-1.jpg"
        imageAlt="False ceiling design by MM Interiors Hyderabad"
      >
        <p>A false ceiling does more than hide wiring. It defines zones in open-plan layouts, integrates ambient lighting, conceals AC piping and adds visual height or drama to a room.</p>
        <p>We design false ceilings for living rooms, bedrooms, dining areas and kitchens, each with room-specific profiles, lighting integration and material considerations.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Ceiling Design Options" />
          <div className="features">
            <div className="feature">
              <h3>Living Room Ceiling</h3>
              <p>Statement ceilings with cove lighting, profile lights and AC box design.</p>
            </div>
            <div className="feature">
              <h3>Bedroom Ceiling</h3>
              <p>Warm, simple ceiling design with indirect lighting for a calm atmosphere.</p>
            </div>
            <div className="feature">
              <h3>Kitchen Ceiling</h3>
              <p>Functional ceilings with task lighting, exhaust access and moisture resistance.</p>
            </div>
            <div className="feature">
              <h3>Cove Lighting</h3>
              <p>Concealed LED strips in ceiling profiles for soft ambient illumination.</p>
            </div>
            <div className="feature">
              <h3>AC Integration</h3>
              <p>Ceiling design that conceals AC piping and return grilles cleanly.</p>
            </div>
            <div className="feature">
              <h3>Material Selection</h3>
              <p>Gypsum, POP or grid ceilings based on room needs and budget.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="False Ceiling FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your False Ceiling Project?"
        description="Discuss your false ceiling design requirements with our team."
        ctaText="Get Ceiling Consultation"
      />
    </>
  );
}
