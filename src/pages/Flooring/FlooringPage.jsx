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
 * URL: 
 * H1: Flooring Solutions for Home Interiors
 * CTA: Discuss Flooring
 */
export default function FlooringPage() {
  const relatedPages = services.filter(s => ['bathroom', 'modular-kitchen', 'living-room'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Flooring' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="The Foundation of Your Interior"
        image="/images/bhk/villa.jpg"
        imageAlt="Flooring design by MM Interiors Hyderabad"
        wideImage
      >
        <p>Flooring sets the base for your entire interior. The right flooring material affects how rooms feel, how easy they are to maintain, and how they connect visually.</p>
        <p>We guide flooring decisions as part of your interior project: material selection, room transitions and maintenance considerations.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Flooring Options" />
          <div className="features">
            <div className="feature">
              <h3>Vitrified Tiles</h3>
              <p>Durable, low-maintenance tile options for common areas.</p>
            </div>
            <div className="feature">
              <h3>Wooden Flooring</h3>
              <p>Engineered wood or laminate flooring for bedrooms and living areas.</p>
            </div>
            <div className="feature">
              <h3>Marble & Granite</h3>
              <p>Natural stone flooring for premium homes and specific areas.</p>
            </div>
            <div className="feature">
              <h3>Vinyl Flooring</h3>
              <p>Waterproof, comfortable and easy-to-install vinyl plank options.</p>
            </div>
            <div className="feature">
              <h3>Transitions</h3>
              <p>Clean transitions between different flooring materials across rooms.</p>
            </div>
            <div className="feature">
              <h3>Maintenance</h3>
              <p>Care and cleaning guidance for each flooring type.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Flooring FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Flooring Project?"
        description="Discuss your flooring requirements with our team."
        ctaText="Discuss Flooring"
      />
    </>
  );
}
