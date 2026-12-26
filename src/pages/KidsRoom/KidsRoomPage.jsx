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
 * Kids Room
 * URL: /kids-room-interiors-hyderabad
 * H1: Kids Room Interior Design in Hyderabad
 * CTA: Design a Kids Room
 */
export default function KidsRoomPage() {
  const relatedPages = services.filter(s => ['bedroom', 'home-office', 'furniture', 'wardrobes'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Kids Room' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="A Room That Grows With Your Child"
        image="/images/kids-room/kids-room-1.jpg"
        imageAlt="Kids room interior design by MM Interiors Hyderabad"
      >
        <p>Children need rooms that are safe, stimulating and organized. As they grow, their room needs change, from play space to study space, from small wardrobes to full storage systems.</p>
        <p>We design kids rooms with durable materials, rounded edges, accessible storage at child height, dedicated study areas, and flexible layouts that can adapt as your child grows.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Kids Room Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Study Area</h3>
              <p>Ergonomic study desks with shelving, lighting and cable management for computers or books.</p>
            </div>
            <div className="feature">
              <h3>Smart Storage</h3>
              <p>Wardrobes, open shelves, under-bed storage and toy organizers at accessible heights.</p>
            </div>
            <div className="feature">
              <h3>Safety First</h3>
              <p>Rounded edges, non-toxic finishes, stable furniture and child-safe hardware.</p>
            </div>
            <div className="feature">
              <h3>Flexible Layout</h3>
              <p>Designs that adapt from toddler to teenager without major renovation.</p>
            </div>
            <div className="feature">
              <h3>Bunk & Loft Beds</h3>
              <p>Space-saving bed solutions for shared rooms or rooms with limited floor area.</p>
            </div>
            <div className="feature">
              <h3>Color & Theme</h3>
              <p>Age-appropriate color palettes and design themes that can be updated over time.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Kids Room FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Design Your Kids Room"
        description="Tell us about your child's age, interests and room dimensions."
        ctaText="Design a Kids Room"
      />
    </>
  );
}
