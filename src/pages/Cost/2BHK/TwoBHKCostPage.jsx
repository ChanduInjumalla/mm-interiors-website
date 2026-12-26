import { Link } from 'react-router-dom';
import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import CTASection from '../../../components/CTA/CTASection';

const SCOPE = [
  'Modular Kitchen (L-shaped or straight)',
  'Master Bedroom Wardrobe',
  'Second Bedroom Wardrobe',
  'TV Unit (floating or wall-to-wall)',
  'False Ceiling (living + bedrooms)',
  'Shoe Rack / Foyer Unit',
  'Wall Paint & Finishes',
  'Lighting Fixtures',
];

export default function TwoBHKCostPage() {
  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Cost Guide', path: '/interior-design-cost-hyderabad' }, { label: '2BHK Cost' }]} />
      </div>

      <PageIntro title="What Goes Into a 2BHK Interior Budget?">
        <p>
          A typical 2BHK interior project includes a modular kitchen, two wardrobes, a TV unit, false ceiling, lighting, shoe rack and wall finishes. The actual cost depends on material quality, kitchen complexity and additional elements you choose.
        </p>
        <p>
          We do not publish fixed package prices because every home is different. During consultation, we provide a detailed scope and cost breakdown based on your specific 2BHK layout and material preferences.
        </p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>Typical 2BHK Scope</h2>
          <div>
            <ul className="rule-list">
              {SCOPE.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="button-row">
              <Link to="/2bhk-interior-design-hyderabad" className="btn btn--secondary">2BHK Design Details</Link>
              <Link to="/interior-design-cost-hyderabad" className="btn btn--secondary">Full Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Get Your 2BHK Estimate" description="Share your 2BHK layout and preferences. We will provide a detailed scope and cost breakdown." ctaText="Get a 2BHK Estimate" />
    </>
  );
}
