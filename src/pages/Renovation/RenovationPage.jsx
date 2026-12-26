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
 * H1: Home Renovation in Hyderabad
 * CTA: Discuss Renovation
 */
export default function RenovationPage() {
  const relatedPages = services.filter(s => ['modular-kitchen', 'bathroom', 'living-room'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Renovation' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Renovate Your Home With a Clear Plan"
        image="/images/full-home-interior.jpg"
        imageAlt="Home renovation by MM Interiors Hyderabad"
        wideImage
      >
        <p>Renovation is different from new interior design. It involves demolition, structural assessment, plumbing/electrical rework and reinstallation. The process needs careful planning to avoid surprises.</p>
        <p>We handle home renovations, including kitchen remodels, bathroom upgrades and room redesigns, with a clear demolition scope, material plan and timeline.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Renovation Services" />
          <div className="features">
            <div className="feature">
              <h3>Kitchen Renovation</h3>
              <p>Complete kitchen redesign with new cabinets, countertops and layout changes.</p>
            </div>
            <div className="feature">
              <h3>Bathroom Renovation</h3>
              <p>Tile replacement, vanity upgrade, waterproofing and fixture updates.</p>
            </div>
            <div className="feature">
              <h3>Room Remodeling</h3>
              <p>Bedroom and living room updates with new design, storage and finishes.</p>
            </div>
            <div className="feature">
              <h3>Demolition Scope</h3>
              <p>Clear assessment of what needs to be removed and what can be retained.</p>
            </div>
            <div className="feature">
              <h3>Structural Assessment</h3>
              <p>Identifying load-bearing elements and structural constraints before redesign.</p>
            </div>
            <div className="feature">
              <h3>Timeline Planning</h3>
              <p>Renovation timeline with phases to minimize disruption to your daily life.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Renovation FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Renovation Project?"
        description="Discuss your renovation requirements with our team."
        ctaText="Discuss Renovation"
      />
    </>
  );
}
