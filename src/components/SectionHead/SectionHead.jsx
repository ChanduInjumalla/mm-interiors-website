import { Link } from 'react-router-dom';

/**
 * SectionHead: left-aligned section title with supporting text (and an
 * optional link) set in the right-hand column.
 */
export default function SectionHead({ title, description, linkText, linkTo, as: Heading = 'h2' }) {
  const hasAside = description || linkText;
  return (
    <div className={`section-head ${hasAside ? '' : 'section-head--solo'}`}>
      <Heading>{title}</Heading>
      {hasAside && (
        <div className="section-head__aside">
          {description && <p>{description}</p>}
          {linkText && <Link to={linkTo} className="text-link">{linkText}</Link>}
        </div>
      )}
    </div>
  );
}
