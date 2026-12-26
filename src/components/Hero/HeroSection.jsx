import { Link } from 'react-router-dom';
import HeroConsultationCard from './HeroConsultationCard';
import './HeroSection.css';

/**
 * HeroSection: headline over a full photograph, consultation form alongside.
 * On phones the form opens as a sheet from its own button.
 */
export default function HeroSection({ 
  h1, 
  description, 
  ctaText, 
  ctaLink = '/get-free-quote',
  secondaryCtaText,
  secondaryCtaLink,
  imageSrc,
  imageAlt,
  className = '',
  showConsultationCard = false,
}) {
  return (
    <section className={`hero ${className}`}>
      <div className="container hero__grid">
        <div className="hero__text">
          <h1 className="hero__title">{h1}</h1>
          {description && <p className="hero__description">{description}</p>}
          <div className="hero__actions">
            {ctaText && <Link to={ctaLink} className="btn btn--white btn--lg">{ctaText}</Link>}
            {secondaryCtaText && secondaryCtaLink && (
              <Link to={secondaryCtaLink} className="btn btn--ghost btn--lg">{secondaryCtaText}</Link>
            )}
          </div>
        </div>

        <div className="hero__photo">
          {imageSrc ? (
            <img src={imageSrc} alt={imageAlt || h1} className="hero__image" fetchPriority="high" />
          ) : (
            <div className="hero__placeholder"><span>{imageAlt || 'MM Interiors Project Photography'}</span></div>
          )}
        </div>

        {showConsultationCard && <HeroConsultationCard />}
      </div>
    </section>
  );
}
