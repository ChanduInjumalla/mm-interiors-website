import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import SectionHead from '../../components/SectionHead/SectionHead';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import CTASection from '../../components/CTA/CTASection';
import StyleQuiz from '../../components/StyleQuiz/StyleQuiz';
import { stylePages } from '../../data/services';
import './InspirationPage.css';

export default function InspirationPage() {
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Inspiration' }]} /></div>

      <PageIntro />

      <section className="section section--flush-top">
        <div className="container">
          <StyleQuiz />
        </div>
      </section>

      <section className="section section--alt" id="styles">
        <div className="container">
          <SectionHead title="Explore Interior Design Styles" />
          <div className="grid grid--3">
            {stylePages.map(style => (
              <ServiceCard key={style.id} service={style} alt={`${style.name} by MM Interiors`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-row">
          <h2>Helpful Guides</h2>
          <ul className="guide-links">
            <li><Link to="/interior-design-cost-hyderabad">Cost Guide</Link></li>
            <li><Link to="/interior-materials-hyderabad">Materials Guide</Link></li>
            <li><Link to="/interior-design-process-hyderabad">Our Process</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </div>
      </section>

      <CTASection title="Inspired?" description="Turn inspiration into reality. Discuss your design preferences with our team." ctaText="Explore Ideas" />
    </>
  );
}
