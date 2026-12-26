import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

export default function TwoBHKPage() {
  const relatedPages = services.filter(s => ['modular-kitchen', 'wardrobes', 'living-room', 'false-ceiling'].includes(s.id));
  const faqs = getFaqsByCategory('cost');

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Home Interiors', path: '/home-interiors-hyderabad' },
          { label: '2BHK' },
        ]} />
      </div>

      <PageIntro
        title="Complete 2BHK Home Interiors"
        image="/images/bhk/2bhk.jpg"
        imageAlt="2BHK interior design by MM Interiors Hyderabad"
        wideImage
      >
        <p>A 2BHK home typically includes a living-dining area, kitchen, master bedroom, second bedroom and one or two bathrooms. Designing all rooms together ensures visual consistency and better material procurement.</p>
        <p>We design 2BHK interiors with smart space utilization, maximizing storage in compact rooms, creating multi-functional furniture and ensuring every square foot is used effectively.</p>
        <h3>Rooms Typically Included</h3>
        <ul className="rule-list">
          <li>Living Room with TV Unit</li>
          <li>Modular Kitchen</li>
          <li>Master Bedroom with Wardrobe</li>
          <li>Second Bedroom with Wardrobe</li>
          <li>False Ceiling & Lighting</li>
          <li>Shoe Rack & Foyer Unit</li>
          <li>Wall Finishes & Paint</li>
        </ul>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>2BHK Interior Design Cost</h2>
          <div className="text-row__body">
            <p>
              Interior design cost for a 2BHK depends on room scope, material quality, hardware selection and design complexity. We provide detailed scope and cost breakdowns during consultation.
            </p>
            <div className="button-row">
              <Link to="/interior-design-cost-hyderabad" className="btn btn--primary">View Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Services Included" pages={relatedPages} />

      <CTASection
        title="Plan Your 2BHK"
        description="Share your 2BHK layout and requirements. We will create a design and scope plan."
        ctaText="Plan My 2BHK"
      />
    </>
  );
}
