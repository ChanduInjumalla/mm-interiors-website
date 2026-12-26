import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

export default function DuplexPage() {
  const relatedPages = services.filter(s => ['staircase', 'living-room', 'modular-kitchen'].includes(s.id));
  const faqs = getFaqsByCategory('cost');

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Home Interiors', path: '/home-interiors-hyderabad' },
          { label: 'Duplex' },
        ]} />
      </div>

      <PageIntro
        title="Two Floors, One Coordinated Design"
        image="/images/bhk/duplex.jpg"
        imageAlt="Modern duplex interior design by MM Interiors Hyderabad"
        wideImage
      >
        <p>Duplexes combine the privacy of two floors with the convenience of an apartment. The design challenge is connecting both floors through the staircase, maintaining visual flow and zoning public and private spaces across levels.</p>
        <p>We design duplex interiors with ground-floor living/dining/kitchen and upper-floor bedrooms, connected by a staircase that becomes a design feature.</p>
        <h3>Rooms Typically Included</h3>
        <ul className="rule-list">
          <li>Ground Floor Living & Dining</li>
          <li>Kitchen</li>
          <li>Staircase Design</li>
          <li>Upper Floor Bedrooms</li>
          <li>Wardrobes</li>
          <li>False Ceiling on Both Floors</li>
          <li>Lighting Design</li>
          <li>Under-Stair Storage</li>
        </ul>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>Duplex Interior Design Cost</h2>
          <div className="text-row__body">
            <p>
              Interior design cost for a duplex depends on room scope, material quality, hardware selection and design complexity. We provide detailed scope and cost breakdowns during consultation.
            </p>
            <div className="button-row">
              <Link to="/interior-design-cost-hyderabad" className="btn btn--primary">View Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Services Included" pages={relatedPages} />

      <CTASection
        title="Plan Your Duplex"
        description="Share your duplex layout and requirements. We will create a design and scope plan."
        ctaText="Discuss Duplex Project"
      />
    </>
  );
}
