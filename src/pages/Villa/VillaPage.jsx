import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

export default function VillaPage() {
  const relatedPages = services.filter(s => ['staircase', 'lighting', 'furniture', 'modular-kitchen'].includes(s.id));
  const faqs = getFaqsByCategory('cost');

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Home Interiors', path: '/home-interiors-hyderabad' },
          { label: 'Villa' },
        ]} />
      </div>

      <PageIntro
        title="Villa Interiors That Match the Scale"
        image="/images/bhk/villa.jpg"
        imageAlt="Luxury villa interior design by MM Interiors Hyderabad"
        wideImage
      >
        <p>Villas offer more space, more freedom and more design possibilities. But they also need more coordination: the staircase connects two floors, the living room might have a double-height ceiling, and the number of rooms demands consistent quality.</p>
        <p>We design villa interiors with attention to spatial drama, material continuity across rooms, custom furniture and lighting design that takes advantage of larger spaces.</p>
        <h3>Rooms Typically Included</h3>
        <ul className="rule-list">
          <li>Double-Height Living Room</li>
          <li>Staircase & Landing Design</li>
          <li>Large Kitchen with Island</li>
          <li>Multiple Bedroom Suites</li>
          <li>Home Office</li>
          <li>Pooja Room</li>
          <li>Outdoor & Balcony Areas</li>
          <li>Custom Furniture</li>
        </ul>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>Villa Interior Design Cost</h2>
          <div className="text-row__body">
            <p>
              Interior design cost for a villa depends on room scope, material quality, hardware selection and design complexity. We provide detailed scope and cost breakdowns during consultation.
            </p>
            <div className="button-row">
              <Link to="/interior-design-cost-hyderabad" className="btn btn--primary">View Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Services Included" pages={relatedPages} />

      <CTASection
        title="Plan Your Villa"
        description="Share your villa layout and requirements. We will create a design and scope plan."
        ctaText="Plan My Villa"
      />
    </>
  );
}
