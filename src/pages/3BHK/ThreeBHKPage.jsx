import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

export default function ThreeBHKPage() {
  const relatedPages = services.filter(s => ['modular-kitchen', 'wardrobes', 'living-room', 'pooja-room', 'false-ceiling'].includes(s.id));
  const faqs = getFaqsByCategory('cost');

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Home Interiors', path: '/home-interiors-hyderabad' },
          { label: '3BHK' },
        ]} />
      </div>

      <PageIntro
        title="Complete 3BHK Home Interiors"
        image="/images/bhk/3bhk.jpg"
        imageAlt="3BHK interior design by MM Interiors Hyderabad"
        wideImage
      >
        <p>A 3BHK home offers more scope: a larger living-dining area, a dedicated kitchen, master bedroom, two additional bedrooms, and often a pooja space. This allows for more design expression while maintaining practical storage.</p>
        <p>We design 3BHK interiors where every room has a clear identity: the master bedroom feels personal, the kids room is functional, the living room impresses, and the kitchen works efficiently.</p>
        <h3>Rooms Typically Included</h3>
        <ul className="rule-list">
          <li>Living Room with TV Unit & Storage</li>
          <li>Dining Area with Crockery Unit</li>
          <li>Modular Kitchen with Tall Unit</li>
          <li>Master Bedroom with Full Wardrobe</li>
          <li>Second Bedroom with Wardrobe</li>
          <li>Third Bedroom / Kids Room</li>
          <li>Pooja Unit or Room</li>
          <li>False Ceiling & Lighting for All Rooms</li>
          <li>Foyer & Shoe Storage</li>
        </ul>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>3BHK Interior Design Cost</h2>
          <div className="text-row__body">
            <p>
              Interior design cost for a 3BHK depends on room scope, material quality, hardware selection and design complexity. We provide detailed scope and cost breakdowns during consultation.
            </p>
            <div className="button-row">
              <Link to="/interior-design-cost-hyderabad" className="btn btn--primary">View Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Services Included" pages={relatedPages} />

      <CTASection
        title="Plan Your 3BHK"
        description="Share your 3BHK layout and requirements. We will create a design and scope plan."
        ctaText="Plan My 3BHK"
      />
    </>
  );
}
