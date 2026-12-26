import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import RelatedPages from '../../components/RelatedPages/RelatedPages';
import { services } from '../../data/services';
import { getFaqsByCategory } from '../../data/faqs';

export default function ApartmentPage() {
  const relatedPages = services.filter(s => ['modular-kitchen', 'wardrobes', 'living-room', 'false-ceiling'].includes(s.id));
  const faqs = getFaqsByCategory('cost');

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Home Interiors', path: '/home-interiors-hyderabad' },
          { label: 'Apartment' },
        ]} />
      </div>

      <PageIntro
        title="Smart Design for Apartment Living"
        image="/images/bhk/apartment.jpg"
        imageAlt="Apartment interior design by MM Interiors Hyderabad"
        wideImage
      >
        <p>Apartments come with fixed layouts, compact rooms and shared walls. Good apartment interior design maximizes storage, creates visual space and works within the constraints of the building.</p>
        <p>We design apartment interiors that feel larger than they are, using vertical storage, multi-functional furniture, light color palettes and clever layout planning.</p>
        <h3>Rooms Typically Included</h3>
        <ul className="rule-list">
          <li>Living-Dining Area</li>
          <li>Modular Kitchen</li>
          <li>Bedrooms with Wardrobes</li>
          <li>False Ceiling & Lighting</li>
          <li>Compact Storage Solutions</li>
          <li>Foyer & Shoe Storage</li>
          <li>Balcony Design</li>
        </ul>
      </PageIntro>

      <section className="section section--alt">
        <div className="container text-row">
          <h2>Apartment Interior Design Cost</h2>
          <div className="text-row__body">
            <p>
              Interior design cost for a apartment depends on room scope, material quality, hardware selection and design complexity. We provide detailed scope and cost breakdowns during consultation.
            </p>
            <div className="button-row">
              <Link to="/interior-design-cost-hyderabad" className="btn btn--primary">View Cost Guide</Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages title="Services Included" pages={relatedPages} />

      <CTASection
        title="Plan Your Apartment"
        description="Share your apartment layout and requirements. We will create a design and scope plan."
        ctaText="Plan My Apartment"
      />
    </>
  );
}
