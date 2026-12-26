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
 * URL: /home-office-interiors-hyderabad
 * H1: Home Office Interior Design in Hyderabad
 * CTA: Design My Study
 */
export default function HomeOfficePage() {
  const relatedPages = services.filter(s => ['kids-room', 'furniture', 'lighting', 'bedroom'].includes(s.id));
  const faqs = getFaqsByCategory('general');

  return (
    <>
      <SEOHead />

      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: 'Home Office' },
        ]} />
      </div>

      {/* Intro */}
      <PageIntro
        title="Work From Home, Designed Properly"
        image="/images/bedroom/bedroom-3.jpg"
        imageAlt="Home office design by MM Interiors Hyderabad"
      >
        <p>A home office or study room needs more than a desk and chair. It needs ergonomic furniture, proper lighting, cable management, sound isolation and storage for documents and equipment.</p>
        <p>We design home offices that fit into your home, whether it is a dedicated room, a bedroom corner, or a partition in the living area.</p>
      </PageIntro>

      {/* What We Offer */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Home Office Design" />
          <div className="features">
            <div className="feature">
              <h3>Ergonomic Desk</h3>
              <p>Custom desk with proper height, depth and cable management channels.</p>
            </div>
            <div className="feature">
              <h3>Shelving & Storage</h3>
              <p>Open shelves, closed cabinets and drawer units for documents and supplies.</p>
            </div>
            <div className="feature">
              <h3>Task Lighting</h3>
              <p>Desk lamp, overhead lighting and screen-friendly ambient light.</p>
            </div>
            <div className="feature">
              <h3>Cable Management</h3>
              <p>Concealed wiring, charging stations and power access points.</p>
            </div>
            <div className="feature">
              <h3>Acoustic Privacy</h3>
              <p>Door, partition or material choices to reduce noise from the rest of the home.</p>
            </div>
            <div className="feature">
              <h3>Video Call Setup</h3>
              <p>Background design and lighting optimized for video calls when relevant.</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} title="Home Office FAQs" />
      )}

      <RelatedPages title="Explore Related Services" pages={relatedPages} />

      <CTASection
        title="Ready for Your Home Office Project?"
        description="Discuss your home office design requirements with our team."
        ctaText="Design My Study"
      />
    </>
  );
}
