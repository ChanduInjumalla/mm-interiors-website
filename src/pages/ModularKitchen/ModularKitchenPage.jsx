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
 * Modular Kitchen
 * URL: /modular-kitchen-design-hyderabad
 * H1: Modular Kitchen Designers in Hyderabad
 * CTA: Get Kitchen Consultation
 */
export default function ModularKitchenPage() {
  const relatedPages = services.filter(s => ['wardrobes', 'living-room', 'dining-room', 'renovation'].includes(s.id));
  const faqs = getFaqsByCategory('kitchen');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Modular Kitchen' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Kitchen Design That Works for Your Family"
        image="/images/kitchen/kitchen-1.jpg"
        imageAlt="Modular kitchen design by MM Interiors Hyderabad"
      >
        <p>The kitchen is where your home comes alive. A well-designed modular kitchen combines efficient workflow, smart storage and quality materials, so cooking feels easy, not cramped.</p>
        <p>We design kitchens based on your actual cooking habits, storage needs, family size and space dimensions. Every cabinet, drawer, countertop and accessory is planned for daily use.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Kitchen Design Elements" />
          <div className="features">
            <div className="feature">
              <h3>Layout Planning</h3>
              <p>L-shaped, U-shaped, parallel or straight, designed for your kitchen dimensions and workflow.</p>
            </div>
            <div className="feature">
              <h3>Cabinet & Shutter Design</h3>
              <p>Handleless, profile handle or knob options in laminate, acrylic, PU or membrane finishes.</p>
            </div>
            <div className="feature">
              <h3>Countertop Selection</h3>
              <p>Granite, quartz or solid surface countertops selected for durability and maintenance.</p>
            </div>
            <div className="feature">
              <h3>Storage Solutions</h3>
              <p>Tall units, corner solutions, drawer organizers, pull-outs and overhead cabinets for maximum storage.</p>
            </div>
            <div className="feature">
              <h3>Hardware & Accessories</h3>
              <p>Soft-close hinges, telescopic channels, cutlery trays, bottle pull-outs and waste management.</p>
            </div>
            <div className="feature">
              <h3>Backsplash & Lighting</h3>
              <p>Tile backsplash options and task lighting for countertop work areas.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Kitchen Design FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready to Design Your Kitchen?"
        description="Discuss your kitchen layout, storage needs and material preferences with our team."
        ctaText="Get Kitchen Consultation"
      />
    </>
  );
}
