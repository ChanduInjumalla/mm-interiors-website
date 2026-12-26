import { Link } from 'react-router-dom';

/**
 * ServiceCard: photo, name and one-line description, linked as a whole.
 * Used for services, home types, styles and related pages.
 * `wide` crops landscape photographs at 3:2 instead of the default 4:5.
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
      <h3 className="card__title">{service.name}</h3>
      {service.description && <p className="card__text">{service.description}</p>}
    </Link>
  );
}
