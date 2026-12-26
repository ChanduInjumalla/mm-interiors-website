import { Link } from 'react-router-dom';
import { trackCTAClick } from '../../utils/analytics';
import { businessInfo } from '../../data/businessInfo';
import './CTASection.css';

/**
 * CTASection: closing consultation band used at the end of most pages.
 */
export default function CTASection({
  title = 'Ready to Start Your Home Interior Project?',
  description = 'Discuss your requirements with our team. We will help you understand scope, materials, timeline and next steps.',
  ctaText = 'Get Free Consultation',
  ctaLink = '/get-free-quote',
}) {
  return (
    <section className="cta-section">
      <div className="container"><div className="cta-section__inner">
        <h2 className="cta-section__title">{title}</h2>
        <div>
          <p className="cta-section__desc">{description}</p>
          <div className="button-row">
            <Link to={ctaLink} className="btn btn--white btn--lg" onClick={() => trackCTAClick(ctaText)}>
              {ctaText}
            </Link>
            <a href={`tel:+91${businessInfo.phone.primary}`} className="btn btn--ghost btn--lg">
              Call {businessInfo.phone.primaryFormatted}
            </a>
          </div>
        </div>
      </div></div>
    </section>
  );
}
