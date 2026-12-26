import SEOHead from '../../../components/SEO/SEOHead';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../../components/PageIntro/PageIntro';
import SectionHead from '../../../components/SectionHead/SectionHead';
import CTASection from '../../../components/CTA/CTASection';
import RelatedPages from '../../../components/RelatedPages/RelatedPages';
import { services } from '../../../data/services';

export default function AffordablePage() {
  const relatedPages = services.filter(s => ['living-room', 'modular-kitchen', 'bedroom'].includes(s.id));

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Inspiration', path: '/interior-design-inspiration-hyderabad' },
          { label: 'Affordable' },
        ]} />
      </div>

      <PageIntro
        title="Smart Design Within Your Budget"
        image="/images/bhk/2bhk.jpg"
        imageAlt="Affordable interior design by MM Interiors Hyderabad"
      >
        <p>Affordable does not mean poor quality. It means smart prioritization: spending more where it matters (kitchen hardware, wardrobe internals) and saving where alternatives exist (paint instead of wallpaper, laminate instead of veneer).</p>
        <p>We help homeowners with limited budgets make informed choices about scope, materials and design complexity so the final result looks and functions well without unnecessary expense.</p>
      </PageIntro>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Budget-Smart Strategies" />
          <div className="features">
            <div className="feature">
              <h3>Scope Prioritization</h3>
              <p>Focus budget on high-impact rooms: kitchen, living room, master bedroom.</p>
            </div>
            <div className="feature">
              <h3>Material Alternatives</h3>
              <p>Cost-effective materials that look good and perform well.</p>
            </div>
            <div className="feature">
              <h3>Standard Sizes</h3>
              <p>Using standard dimensions to reduce custom manufacturing cost.</p>
            </div>
            <div className="feature">
              <h3>Paint Over Panels</h3>
              <p>Painted accent walls instead of expensive wall treatments where appropriate.</p>
            </div>
            <div className="feature">
              <h3>Essential Hardware</h3>
              <p>Good quality soft-close hinges and basic accessories; skip luxury add-ons.</p>
            </div>
            <div className="feature">
              <h3>Phase Planning</h3>
              <p>Completing interiors in phases to spread cost over time.</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Related Services" pages={relatedPages} />

      <CTASection
        title="Interested in Affordable Design?"
        description="Discuss your design preferences and see how we can bring this style to your home."
        ctaText="Discuss My Budget"
      />
    </>
  );
}
