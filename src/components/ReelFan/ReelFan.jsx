import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowIcon, CloseIcon } from '../Icons/Icons';
import './ReelFan.css';

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2z" /></svg>
);

const formatDate = (date) => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const embedUrl = (link) => `${link.split('?')[0].replace(/\/$/, '')}/embed/`;

/**
 * ReelFan: the newest Instagram videos, opened out like a peacock's tail.
 * The newest is in the middle. Swiping or the arrows turn the fan, and a tap
 * plays the video on the page. Nothing is shown until there are videos.
 */
export default function ReelFan({ title, description, account }) {
  const [reels, setReels] = useState([]);
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [playing, setPlaying] = useState(null);
  const stageRef = useRef(null);
  const swipe = useRef({ x: 0, moved: false });
  const count = reels.length;

  useEffect(() => {
    const request = new AbortController();
    fetch('/api/reels', { signal: request.signal })
      .then((r) => r.json())
      .then((data) => setReels(data.reels || []))
      .catch(() => {});
    return () => request.abort();
  }, []);

  // The fan opens when it comes into view
  useEffect(() => {
    if (!count || !stageRef.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsOpen(true);
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [count]);

  const turn = useCallback((by) => setActive((i) => (i + by + count) % count), [count]);
  const closePlayer = useCallback(() => setPlaying(null), []);

  if (!count) return null;

  const onPointerDown = (e) => { swipe.current = { x: e.clientX, moved: false }; };
  const onPointerUp = (e) => {
    const distance = e.clientX - swipe.current.x;
    if (Math.abs(distance) < 36) return;
    swipe.current.moved = true;
    turn(distance < 0 ? 1 : -1);
  };
  const onCardClick = (index) => {
    if (swipe.current.moved) { swipe.current.moved = false; return; }
    setActive(index);
    setPlaying(index);
  };

  return (
    <section className="section reels" aria-label={title}>
      <div className="container">
        <div className="reels__panel">
          <div className="reels__head">
            <h2>{title}</h2>
            <p>{description}</p>
          </div>

          <div
            ref={stageRef}
            className={`reels__stage ${isOpen ? 'is-open' : ''}`}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            {reels.map((reel, i) => {
              let place = (i - active + count) % count;
              if (place > count / 2) place -= count;
              return (
                <button
                  key={reel.id}
                  type="button"
                  className={`reels__card ${place === 0 ? 'is-active' : ''}`}
                  style={{ '--place': place, '--far': Math.abs(place) }}
                  aria-label={`Play video: ${reel.title || formatDate(reel.date)}`}
                  onClick={() => onCardClick(i)}
                >
                  <img src={reel.cover} alt="" loading="lazy" draggable="false" />
                  <span className="reels__play"><PlayIcon /></span>
                </button>
              );
            })}
          </div>

          <div className="reels__foot">
            {count > 1 && <button type="button" className="reels__arrow reels__arrow--back" aria-label="Previous video" onClick={() => turn(-1)}><ArrowIcon size={20} /></button>}
            <p className="reels__caption" aria-live="polite">
              <span>{reels[active].title || 'Watch this video'}</span>
              <time dateTime={reels[active].date}>{formatDate(reels[active].date)}</time>
            </p>
            {count > 1 && <button type="button" className="reels__arrow" aria-label="Next video" onClick={() => turn(1)}><ArrowIcon size={20} /></button>}
          </div>

          <a href={`https://www.instagram.com/${account}/`} target="_blank" rel="noopener noreferrer" className="btn btn--white reels__follow">
            Follow on Instagram
          </a>
        </div>
      </div>
      {playing !== null && <ReelPlayer reel={reels[playing]} onClose={closePlayer} />}
    </section>
  );
}

/* The video over the page. Videos with licensed music play in Instagram's own player. */
function ReelPlayer({ reel, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <div className="reel-player" role="dialog" aria-modal="true" aria-label={reel.title || 'Instagram video'} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`reel-player__frame ${reel.video ? '' : 'reel-player__frame--embed'}`}>
        {reel.video
          ? <video src={reel.video} poster={reel.cover} controls autoPlay playsInline />
          : <iframe src={embedUrl(reel.link)} title={reel.title || 'Instagram video'} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />}
      </div>
      <a href={reel.link} target="_blank" rel="noopener noreferrer" className="reel-player__link">Open in Instagram</a>
      <button ref={closeRef} type="button" className="reel-player__close" aria-label="Close video" onClick={onClose}><CloseIcon size={22} /></button>
    </div>,
    document.body,
  );
}
