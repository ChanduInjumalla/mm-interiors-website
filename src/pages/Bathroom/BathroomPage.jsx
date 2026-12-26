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
 * URL: /bathroom-interiors-hyderabad
 * H1: Bathroom Interior Design in Hyderabad
 * CTA: Discuss Bathroom Interiors
 */
export default function BathroomPage() {
  const relatedPages = services.filter(s => ['plumbing', 'renovation', 'flooring'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Bathroom' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Functional Bathrooms With Good Design"
        image="/images/bathroom/bathroom-1.jpg"
        imageAlt="Bathroom interior design by MM Interiors Hyderabad"
      >
        <p>Bathroom interiors go beyond tiles. Good bathroom design considers vanity placement, storage, lighting, ventilation and moisture management.</p>
        <p>We help plan bathroom layouts, select materials and coordinate with plumbing requirements to create bathrooms that are practical and well-designed.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Bathroom Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Vanity Design</h3>
              <p>Custom vanity units with basin, mirror, storage and countertop.</p>
            </div>
            <div className="feature">
              <h3>Tile Selection</h3>
              <p>Guidance on floor and wall tile selection, patterns and grouting.</p>
            </div>
            <div className="feature">
              <h3>Storage Solutions</h3>
              <p>Recessed niches, medicine cabinets and under-vanity storage.</p>
            </div>
            <div className="feature">
              <h3>Lighting</h3>
              <p>Mirror lighting, shower area lighting and ambient bathroom lighting.</p>
            </div>
            <div className="feature">
              <h3>Shower Partition</h3>
              <p>Glass partition design for wet and dry zone separation.</p>
            </div>
            <div className="feature">
              <h3>Plumbing Coordination</h3>
              <p>Fixture placement coordination with plumbing requirements.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Bathroom FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Bathroom Project?"
        description="Discuss your bathroom design requirements with our team."
        ctaText="Discuss Bathroom Interiors"
      />
    </>
  );
}
