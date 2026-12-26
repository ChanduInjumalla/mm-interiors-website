import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CTASection from '../../components/CTA/CTASection';
import FAQSection from '../../components/FAQ/FAQSection';
import { getFaqsByCategory } from '../../data/faqs';
import './ProcessPage.css';

export default function ProcessPage() {
  const faqs = getFaqsByCategory('process');
  const steps = [
    { title: 'Consultation', desc: 'We start with a conversation about your home: layout, family size, requirements, budget and timeline. If needed, we visit your site.' },
    { title: 'Requirement Understanding', desc: 'We document your room-by-room requirements, storage needs, material preferences and any specific design ideas you have.' },
    { title: 'Design Development', desc: 'We create layouts, 3D visualizations, material boards and detailed scope documents. You review and provide feedback.' },
    { title: 'Material Selection', desc: 'We present material options (laminates, hardware, countertops, finishes) with samples so you can see and feel before choosing.' },
    { title: 'Approval & Agreement', desc: 'Once the design and materials are finalized, we formalize the scope, timeline and cost before starting work.' },
    { title: 'Manufacturing', desc: 'Kitchen cabinets, wardrobes, TV units and furniture are manufactured in our facility under quality control.' },
    { title: 'Site Execution', desc: 'Civil work, electrical, painting, false ceiling and installations happen at your home with our team managing coordination.' },
    { title: 'Quality Check & Handover', desc: 'Final inspection, touch-ups, cleaning and handover of your completed home interiors.' },
  ];

  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Our Process' }]} />
      </div>

      <PageIntro title="How Your Interior Project Works">
        <p>A transparent, structured process so you know exactly what to expect at every stage.</p>
      </PageIntro>

      <section className="section section--flush-top">
        <ol className="container process-steps">
          {steps.map((step, index) => (
            <li key={step.title} className="process-step">
              <span className="process-step__num">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <FAQSection faqs={faqs} title="Process FAQs" />

      <CTASection title="Start Your Interior Project" description="The first step is a conversation. Tell us about your home and we will guide you from there." ctaText="Book Consultation" />
    </>
  );
}
