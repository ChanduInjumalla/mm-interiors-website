import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import SectionHead from '../../components/SectionHead/SectionHead';
import CTASection from '../../components/CTA/CTASection';
import FAQSection from '../../components/FAQ/FAQSection';
import CostCalculator from '../../components/CostCalculator/CostCalculator';
import { getFaqsByCategory } from '../../data/faqs';

const COST_FACTORS = [
  { title: 'Home Size (BHK)', desc: 'A 2BHK has fewer rooms and less scope than a 3BHK or 4BHK. More rooms = more materials, more labor, more cost.' },
  { title: 'Scope of Work', desc: 'Full home interiors cost more than individual rooms. The scope of each room also varies: a kitchen with a tall unit costs more than one without.' },
  { title: 'Material Selection', desc: 'Laminate vs. acrylic vs. PU finish. MR plywood vs. BWR plywood. Each material choice affects durability and cost.' },
  { title: 'Hardware Quality', desc: 'Soft-close hinges, telescopic channels, lift-up systems: quality hardware adds to kitchen and wardrobe cost but improves daily use.' },
  { title: 'Civil & Electrical', desc: 'Flooring changes, wall demolition, electrical rewiring, plumbing modifications: these civil works add to the overall project budget.' },
  { title: 'Design Complexity', desc: 'Custom curved elements, detailed ceiling work, imported finishes and non-standard designs require more time and skill.' },
];

export default function CostGuidePage() {
  const faqs = getFaqsByCategory('cost');
  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Cost Guide' }]} />
      </div>

      <PageIntro title="Calculate Your Home Interior Cost in 30 Seconds">
        <p>
          Select your home size and preferences to get a transparent price range based on current
          Hyderabad rates.
        </p>
      </PageIntro>

      <section className="section section--flush-top">
        <div className="container">
          <CostCalculator />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            title="What Affects Interior Design Cost?"
            description="Interior design cost is not a single number. It depends on factors specific to your home, scope and choices. Understanding them helps you plan your budget and make informed trade-offs."
          />
          <div className="features">
            {COST_FACTORS.map((item) => (
              <div key={item.title} className="feature">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-row">
          <h2>Cost by BHK</h2>
          <div className="button-row">
            <Link to="/2bhk-interior-design-cost-hyderabad" className="btn btn--primary">2BHK Cost</Link>
            <Link to="/3bhk-interior-design-cost-hyderabad" className="btn btn--primary">3BHK Cost</Link>
            <Link to="/interior-design-process-hyderabad" className="btn btn--secondary">Our Process</Link>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} title="Cost FAQs" />

      <CTASection
        title="Get a Project Estimate"
        description="Share your home details and we will help you understand the likely scope and cost for your project."
        ctaText="Request a Project Estimate"
      />
    </>
  );
}
