import { Link } from 'react-router-dom';
import { ArrowIcon } from '../Icons/Icons';

/**
 * ServiceCard: photo, name and one-line description, linked as a whole.
 * Used for services, home types, styles and related pages.
 * `wide` uses a lower crop for landscape photographs.
 */
export default function ServiceCard({ service, wide = false, alt }) {
  return (
    <Link to={service.url} className={`card ${wide ? 'card--wide' : ''}`}>
      <div className="card__image-wrapper">
        {service.image ? (
          <img
            src={service.image}
            alt={alt || `${service.name} by MM Interiors in Hyderabad`}
            className="card__image"
            loading="lazy"
          />
        ) : (
          <div className="card__image placeholder-image">{service.name}</div>
        )}
      </div>
      <div className="card__body">
        <h3 className="card__title">{service.name}</h3>
        <span className="card__arrow" aria-hidden="true"><ArrowIcon size={17} /></span>
        {service.description && <p className="card__text">{service.description}</p>}
      </div>
    </Link>
  );
}
