import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

export default function FourBHKVillaPage() {
  const relatedPages = services.filter(s => ['modular-kitchen', 'staircase', 'lighting', 'furniture'].includes(s.id));
  const faqs = getFaqsByCategory('cost');

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Home Interiors', path: '/home-interiors-hyderabad' },
          { label: '4BHK / Villa' },
        ]} />
      </div>

      <PageIntro
        title="Large Homes Deserve Careful Design"
        image="/images/bhk/4bhk-villa.jpg"
        imageAlt="4BHK and luxury villa interior design by MM Interiors Hyderabad"
        wideImage
      >
        <p>4BHK homes and villas have unique challenges: more rooms to coordinate, double-height spaces, staircases, outdoor areas and larger budgets that demand quality at every turn.</p>
        <p>We design large homes with attention to flow between floors, consistent material quality across rooms, and custom solutions for unique spaces like staircases, home offices and entertainment areas.</p>
        <h3>Rooms Typically Included</h3>
        <ul className="rule-list">
          <li>Formal & Informal Living Areas</li>
          <li>Dining Room</li>
          <li>Large Modular Kitchen</li>
          <li>Master Suite</li>
          <li>Three Additional Bedrooms</li>
          <li>Pooja Room</li>
          <li>Staircase & Landing Areas</li>
          <li>Home Office / Study</li>
          <li>False Ceiling & Lighting Throughout</li>
          <li>Custom Furniture</li>
        </ul>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>4BHK / Villa Interior Design Cost</h2>
          <div className="text-row__body">
            <p>
              Interior design cost for a 4BHK or villa depends on room scope, material quality, hardware selection and design complexity. We provide detailed scope and cost breakdowns during consultation.
            </p>
            <div className="button-row">
              <Link to="/interior-design-cost-hyderabad" className="btn btn--primary">View Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Services Included" pages={relatedPages} />

      <CTASection
        title="Plan Your 4BHK / Villa"
        description="Share your 4BHK or villa layout and requirements. We will create a design and scope plan."
        ctaText="Plan a Large Home"
      />
    </>
  );
}
