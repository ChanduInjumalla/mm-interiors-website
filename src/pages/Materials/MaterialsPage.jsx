import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import SectionHead from '../../components/SectionHead/SectionHead';
import CTASection from '../../components/CTA/CTASection';
import FAQSection from '../../components/FAQ/FAQSection';
import MaterialViewer from '../../components/MaterialViewer/MaterialViewer';
import { getFaqsByCategory } from '../../data/faqs';

const MATERIALS = [
  { title: 'Plywood', desc: 'The structural base for kitchens and wardrobes. MR grade for dry areas, BWR grade for kitchens and bathrooms.' },
  { title: 'Laminates', desc: 'Surface finish material in hundreds of colors and textures. Affordable, durable and easy to maintain.' },
  { title: 'Hardware', desc: 'Hinges, channels, handles and accessories. Quality hardware affects daily use: soft-close, load capacity and longevity.' },
  { title: 'Countertops', desc: 'Kitchen and bathroom surfaces in granite, quartz or solid surface. Each has different maintenance and durability profiles.' },
  { title: 'Edge Banding', desc: 'Edge finish that protects plywood edges from moisture and gives a clean appearance.' },
  { title: 'Paint & Finishes', desc: 'Wall paints from standard emulsion to premium washable finishes. Primer, putty and preparation matter.' },
];

export default function MaterialsPage() {
  const faqs = getFaqsByCategory('materials');
  return (
    <>
      <SEOHead />
      <div className="container"><Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Materials' }]} /></div>

      <PageIntro title="Explore What Goes Inside Your Home">
        <p>
          Select any material below to see its specifications, durability grading and recommended
          application.
        </p>
      </PageIntro>

      <section className="section section--flush-top">
        <div className="container">
          <MaterialViewer />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Materials Used in Home Interiors" />
          <div className="features">
            {MATERIALS.map((item) => (
              <div key={item.title} className="feature">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} title="Materials FAQs" />
      <CTASection title="Discuss Materials for Your Project" description="We will explain material options, show samples and help you choose based on durability, budget and appearance." ctaText="Discuss Materials" />
    </>
  );
}
