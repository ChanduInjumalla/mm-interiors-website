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
 * URL: /interior-lighting-design-hyderabad
 * H1: Interior Lighting Design in Hyderabad
 * CTA: Plan My Lighting
 */
export default function LightingPage() {
  const relatedPages = services.filter(s => ['false-ceiling', 'living-room', 'bedroom', 'modular-kitchen'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Lighting' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Lighting That Changes How Your Home Feels"
        image="/images/false-ceiling/false-ceiling-2.jpg"
        imageAlt="Interior lighting design by MM Interiors Hyderabad"
      >
        <p>Good lighting is layered: ambient light fills the room, task light helps you work, accent light highlights design features, and concealed light creates mood. Most homes only use one layer.</p>
        <p>We plan lighting for every room as part of the interior design, not as an afterthought. The right lighting makes good design look great.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Lighting Design Services" />
          <div className="features">
            <div className="feature">
              <h3>Ambient Lighting</h3>
              <p>General room illumination through ceiling lights, cove lights and downlights.</p>
            </div>
            <div className="feature">
              <h3>Task Lighting</h3>
              <p>Focused lighting for kitchen counters, study desks, mirrors and reading areas.</p>
            </div>
            <div className="feature">
              <h3>Accent Lighting</h3>
              <p>Spot lights, strip lights and wall washers to highlight textures and artwork.</p>
            </div>
            <div className="feature">
              <h3>Concealed Lighting</h3>
              <p>LED strips in ceiling profiles, behind panels and under cabinets.</p>
            </div>
            <div className="feature">
              <h3>Pendant & Statement</h3>
              <p>Dining, foyer and staircase pendant lights as design focal points.</p>
            </div>
            <div className="feature">
              <h3>Smart Controls</h3>
              <p>Dimming, scene setting and switch planning for convenient control.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Lighting FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Lighting Project?"
        description="Discuss your lighting design requirements with our team."
        ctaText="Plan My Lighting"
      />
    </>
  );
}
