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
 * H1: Custom Furniture Design in Hyderabad
 * CTA: Discuss Custom Furniture
 */
export default function FurniturePage() {
  const relatedPages = services.filter(s => ['living-room', 'bedroom', 'dining-room'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Furniture' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Furniture Made for Your Space"
        image="/images/living-room/living-room-1.jpg"
        imageAlt="Custom furniture by MM Interiors Hyderabad"
      >
        <p>Standard furniture does not always fit your room dimensions or design vision. Custom furniture, designed for your specific space and needs, integrates perfectly with the rest of your interior.</p>
        <p>We design and manufacture custom sofas, beds, dining tables, consoles, bookshelves and storage units as part of your interior project.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Custom Furniture Options" />
          <div className="features">
            <div className="feature">
              <h3>Sofas & Seating</h3>
              <p>Custom sofas, accent chairs and ottomans in your choice of fabric and dimensions.</p>
            </div>
            <div className="feature">
              <h3>Beds & Headboards</h3>
              <p>Upholstered beds, platform beds and custom headboard designs.</p>
            </div>
            <div className="feature">
              <h3>Dining Tables</h3>
              <p>Tables in wood, marble or glass top with custom base designs.</p>
            </div>
            <div className="feature">
              <h3>Consoles & Side Tables</h3>
              <p>Foyer consoles, bedside tables and living room accent pieces.</p>
            </div>
            <div className="feature">
              <h3>Bookshelves & Display</h3>
              <p>Open shelving, ladder shelves and built-in bookcase units.</p>
            </div>
            <div className="feature">
              <h3>Storage Units</h3>
              <p>Custom cabinets, chests and storage benches for specific needs.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Furniture FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Furniture Project?"
        description="Discuss your furniture requirements with our team."
        ctaText="Discuss Custom Furniture"
      />
    </>
  );
}
