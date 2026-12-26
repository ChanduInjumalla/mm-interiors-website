import { Link } from 'react-router-dom';
import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import CTASection from '../../../components/CTA/CTASection';

const SCOPE = [
  'Modular Kitchen (L-shaped or U-shaped with tall unit)',
  'Master Bedroom Wardrobe (full wall)',
  'Second Bedroom Wardrobe',
  'Third Bedroom / Kids Room Wardrobe',
  'TV Unit with Back Panel',
  'Crockery Unit / Dining Storage',
  'False Ceiling (all rooms)',
  'Pooja Unit or Room',
  'Shoe Rack & Foyer Unit',
  'Wall Finishes & Paint',
  'Lighting for All Rooms',
];

export default function ThreeBHKCostPage() {
  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Cost Guide', path: '/interior-design-cost-hyderabad' }, { label: '3BHK Cost' }]} />
      </div>

      <PageIntro title="What Goes Into a 3BHK Interior Budget?">
        <p>
          A 3BHK home has more scope than a 2BHK: an additional bedroom, often a larger kitchen, a dining area, possibly a pooja room and more wardrobe requirements. Each addition affects the total budget.
        </p>
        <p>
          The actual cost depends on whether you include all rooms or prioritize certain spaces, what material tier you choose, and whether additional elements like a bar unit, study corner or full pooja room are included.
        </p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>Typical 3BHK Scope</h2>
          <div>
            <ul className="rule-list">
              {SCOPE.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="button-row">
              <Link to="/3bhk-interior-design-hyderabad" className="btn btn--secondary">3BHK Design Details</Link>
              <Link to="/interior-design-cost-hyderabad" className="btn btn--secondary">Full Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Get Your 3BHK Estimate" description="Share your 3BHK layout and requirements. We will provide a detailed scope and cost breakdown." ctaText="Get a 3BHK Estimate" />
    </>
  );
}
