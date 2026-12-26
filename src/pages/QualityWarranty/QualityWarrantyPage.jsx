import SEOHead from '../../components/SEO/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import SectionHead from '../../components/SectionHead/SectionHead';
import { CheckIcon } from '../../components/Icons/Icons';
import CTASection from '../../components/CTA/CTASection';
import './QualityWarrantyPage.css';

const GUARANTEES = [
  {
    badge: '10-Year Coverage',
    title: '10-Year Material Warranty',
    desc: 'Comprehensive warranty covering all core plywood structural integrity, anti-termite protection, and surface delamination across modular kitchens and wardrobes.',
    points: ['100% replacement for material defects', 'Valid across all BWR & HDHMR woodwork', 'Formal warranty certificate provided at handover'],
  },
  {
    badge: 'Strict Timeline',
    title: '45-Day Move-In Handover Guarantee',
    desc: 'Structured project milestones ensure your home is fully completed, deep-cleaned, and delivered on time without frustrating delays.',
    points: ['Dedicated site supervisor for coordination', 'Weekly milestone photo updates on WhatsApp', 'Zero delay penalty commitment'],
  },
  {
    badge: 'Price Transparency',
    title: '0% Hidden Cost Price Lock Guarantee',
    desc: 'No surprise bills midway through execution. The quotation agreed upon after 3D design approval is 100% price-locked.',
    points: ['Transparent itemized room-by-room pricing', 'Includes all hardware, labor and site execution', 'No sudden surcharge demands'],
  },
  {
    badge: 'Precision Engineering',
    title: 'Factory Machine Edge-Banding',
    desc: 'All cabinet edges are sealed using industrial automated edge-banding machines with high-heat adhesive for 100% water-resistant protection.',
    points: ['Zero edge peeling or bubbling', 'Seamless aesthetic hairline joints', 'Protects against kitchen steam and bathroom humidity'],
  },
];

const INSPECTION_POINTS = [
  { title: 'Raw Material Calibration', desc: '100% inspection of plywood brand, grade (IS:710/IS:303), and uniform sheet thickness before cutting.' },
  { title: 'Precision Factory Cutting', desc: 'Computerized panel saws ensure exact 90-degree square cuts for perfectly aligned cabinets.' },
  { title: 'Automated Edge Sealing', desc: 'Hot-melt adhesive application for waterproof edge protection against moisture penetration.' },
  { title: 'Hardware Load Testing', desc: 'Soft-close hinges and drawer runners tested for smooth feather glide under load.' },
  { title: 'Laser Level Site Installation', desc: 'Wall cabinets and base units mounted using precision laser levels for zero sagging.' },
  { title: 'Electrical & Lighting Verification', desc: 'Full testing of profile LED channels, strip drivers, and spotlight connections.' },
  { title: 'Countertop & Plumbing Alignment', desc: 'Quartz/Granite sink and faucet cutouts sealed with food-grade silicone sealant.' },
  { title: 'Pre-Handover Deep Clean & Snag Check', desc: 'Complete removal of sawdust, protective films, and thorough 50-point inspection before keys are handed over.' },
];

export default function QualityWarrantyPage() {
  return (
    <>
      <SEOHead />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Quality & Warranty' }]} />
      </div>

      <PageIntro title="Built to Last. Delivered on Time.">
        <p>
          We take full accountability for your home interior project, from factory-grade materials
          to precision on-site execution.
        </p>
      </PageIntro>

      <section className="section section--flush-top">
        <div className="container guarantees">
          {GUARANTEES.map((g) => (
            <article key={g.title} className="guarantee">
              <div>
                <h3>{g.title}</h3>
                <p className="guarantee__badge">{g.badge}</p>
              </div>
              <div>
                <p className="guarantee__desc">{g.desc}</p>
                <ul>
                  {g.points.map((pt) => (
                    <li key={pt}><CheckIcon /> {pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead title="Our 8-Point Quality Inspection" />
          <ol className="features features--4">
            {INSPECTION_POINTS.map((pt, index) => (
              <li key={pt.title} className="feature">
                <span className="feature__step">{index + 1}</span>
                <h3>{pt.title}</h3>
                <p>{pt.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        title="Experience Worry-Free Home Interiors"
        description="Book a free consultation today to discuss your floor plan and explore material samples."
        ctaText="Book Free Consultation"
      />
    </>
  );
}
