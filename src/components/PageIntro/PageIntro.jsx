import { useLocation } from 'react-router-dom';
import { getSeoData } from '../../utils/seo';
import './PageIntro.css';

/**
 * PageIntro: opening block for inner pages.
 *
 * The page's H1 comes from the SEO map (seo.js) and names the page; `title` is
 * the editorial headline beneath it. With an image the block is a split layout,
 * without one it is a single text column.
 */
export default function PageIntro({ title, image, imageAlt, wideImage = false, children }) {
  const { pathname } = useLocation();
  const { h1 } = getSeoData(pathname);

  return (
    <section className="section page-intro">
      <div className={`container page-intro__inner ${image ? 'page-intro__inner--split' : ''} ${wideImage ? 'page-intro__inner--wide' : ''}`}>
        <div className="page-intro__text">
          {title ? (
            <>
              <h1 className="page-intro__name">{h1}</h1>
              <h2 className="page-intro__title">{title}</h2>
            </>
          ) : (
            <h1 className="page-intro__title">{h1}</h1>
          )}
          <div className="page-intro__body">{children}</div>
        </div>
        {image && (
          <div className="page-intro__media">
            <img src={image} alt={imageAlt} fetchPriority="high" />
          </div>
        )}
      </div>
    </section>
  );
}
