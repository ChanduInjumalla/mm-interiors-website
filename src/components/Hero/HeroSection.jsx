import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../Icons/Icons';
import HeroConsultationCard from './HeroConsultationCard';
import './HeroSection.css';

/**
 * HeroSection: headline over a full photograph, consultation form alongside.
 * On phones the photograph fills the first screen, and a rail of small room
 * photos changes it. It moves on by itself until a room is chosen.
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
  rooms = [],
}) {
  const [active, setActive] = useState(0);
  const [isAuto, setIsAuto] = useState(true);

  useEffect(() => {
    const isPhone = window.matchMedia('(max-width: 768px)').matches;
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isAuto || !isPhone || isStill || rooms.length < 2) return undefined;
    const timer = setInterval(() => setActive((i) => (i + 1) % rooms.length), 4500);
    return () => clearInterval(timer);
  }, [isAuto, rooms.length]);

  return (
    <section className={`hero ${className}`}>
      <div className="container hero__grid">
        <div className="hero__text">
          <h1 className="hero__title">{h1}</h1>
          {description && <p className="hero__description">{description}</p>}
          <div className="hero__actions">
            {ctaText && <Link to={ctaLink} className="btn btn--white btn--lg">{ctaText}</Link>}
            {secondaryCtaText && secondaryCtaLink && (
              <Link to={secondaryCtaLink} className="btn btn--ghost btn--lg">
                {secondaryCtaText}<span className="hero__cta-arrow"><ArrowIcon size={18} /></span>
              </Link>
            )}
          </div>
        </div>

        <div className="hero__photo">
          {imageSrc ? (
            <img src={imageSrc} alt={imageAlt || h1} className="hero__image" fetchPriority="high" />
          ) : (
            <div className="hero__placeholder"><span>{imageAlt || 'MM Interiors Project Photography'}</span></div>
          )}
          {rooms.slice(1).map((room, i) => (
            <img key={room.image} src={room.image} alt="" loading="lazy" className={`hero__room ${active === i + 1 ? 'is-active' : ''}`} />
          ))}
        </div>

        {rooms.length > 1 && (
          <div className="hero__rail" role="group" aria-label="Choose a room photo">
            {rooms.map((room, i) => (
              <button
                key={room.image}
                type="button"
                className={i === active ? 'is-active' : ''}
                aria-pressed={i === active}
                aria-label={room.name}
                onClick={() => { setActive(i); setIsAuto(false); }}
              >
                <span className="hero__rail-name" aria-hidden="true">{room.name}</span>
                <img src={room.image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}

        {showConsultationCard && <HeroConsultationCard />}
      </div>
    </section>
  );
}
