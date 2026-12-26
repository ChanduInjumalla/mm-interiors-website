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
 * Wardrobes
 * URL: /wardrobe-design-hyderabad
 * H1: Wardrobe Designers in Hyderabad
 * CTA: Plan My Wardrobe
 */
export default function WardrobesPage() {
  const relatedPages = services.filter(s => ['bedroom', 'master-bedroom', 'kids-room', 'modular-kitchen'].includes(s.id));
  const faqs = getFaqsByCategory('bedroom');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Wardrobes' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Wardrobes Designed for How You Store"
        image="/images/wardrobe/wardrobe-11.jpg"
        imageAlt="Premium wardrobe design by MM Interiors Hyderabad"
      >
        <p>A wardrobe is not just a box with shelves. Good wardrobe design considers what you store (clothes, accessories, shoes, bed linen) and creates dedicated zones for each category.</p>
        <p>We design wardrobes based on your actual storage habits, room dimensions and door preferences. Sliding doors for compact rooms, hinged for larger spaces, with loft storage where ceiling height allows.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Wardrobe Design Options" />
          <div className="features">
            <div className="feature">
              <h3>Sliding Wardrobes</h3>
              <p>Space-efficient sliding door wardrobes for compact bedrooms with smooth track systems.</p>
            </div>
            <div className="feature">
              <h3>Hinged Wardrobes</h3>
              <p>Traditional hinged door wardrobes for larger rooms with full-width access.</p>
            </div>
            <div className="feature">
              <h3>Walk-in Closets</h3>
              <p>Dedicated dressing areas with open shelving, drawers and hanging systems for larger bedrooms.</p>
            </div>
            <div className="feature">
              <h3>Loft Storage</h3>
              <p>Overhead loft units utilizing vertical space for seasonal storage and bed linen.</p>
            </div>
            <div className="feature">
              <h3>Internal Organization</h3>
              <p>Hanging rods, adjustable shelves, drawer dividers, tie/belt racks and pull-out trays.</p>
            </div>
            <div className="feature">
              <h3>Finish Options</h3>
              <p>Laminate, veneer, lacquer and membrane finishes to match your bedroom design.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Wardrobe FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Plan Your Wardrobe"
        description="Share your storage requirements and room dimensions. We will design wardrobes that work for you."
        ctaText="Plan My Wardrobe"
      />
    </>
  );
}
