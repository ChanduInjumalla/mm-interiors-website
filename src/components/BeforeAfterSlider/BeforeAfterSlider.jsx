import { useState, useRef, useCallback } from 'react';
import './BeforeAfterSlider.css';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before (Raw Site)',
  afterLabel = 'After (Delivered)',
  title,
  location,
  description,
}) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="ba-card">
      <div 
        className="ba-slider"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <img 
          src={afterImage} 
          alt={afterLabel} 
          className="ba-slider__img ba-slider__img--after" 
          loading="lazy" 
        />
        <span className="ba-slider__tag ba-slider__tag--after">{afterLabel}</span>

        {/* Before Image (Clipped Overlay) */}
        <div 
          className="ba-slider__overlay" 
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img 
            src={beforeImage} 
            alt={beforeLabel} 
            className="ba-slider__img ba-slider__img--before" 
            loading="lazy" 
          />
          <span className="ba-slider__tag ba-slider__tag--before">{beforeLabel}</span>
        </div>

        {/* Draggable Divider Line */}
        <div 
          className="ba-slider__divider" 
          style={{ left: `${sliderPos}%` }}
          onMouseDown={handleMouseDown}
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(sliderPos)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(0, p - 5));
            if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(100, p + 5));
          }}
        >
          <div className="ba-slider__handle" aria-hidden="true">
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 1L1 6l5 5M14 1l5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>

      {(title || description) && (
        <div className="ba-card__info">
          {title && <h3>{title}</h3>}
          {location && <p className="ba-card__location">{location}</p>}
          {description && <p className="ba-card__desc">{description}</p>}
        </div>
      )}
    </div>
  );
}
