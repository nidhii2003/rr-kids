import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const slidesData = [
  { id: 1, image: 'images/event1.jpg', alt: 'Successful event kids collection display' },
  { id: 2, image: 'images/event2.jpeg', alt: 'Wholesale kids wear exhibition stand' },
  { id: 3, image: 'images/event3.jpg', alt: 'Kids apparel showroom highlight' },
  { id: 4, image: 'images/event4.jpeg', alt: 'R.R Kids wholesale booth' },
  { id: 5, image: 'images/event5.jpg', alt: 'R.R Kids collection photoshoot' },
];

export default function EventSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);
  const touchStartX = useRef(null);

  const stopSlider = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    stopSlider();
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slidesData.length);
      }, 3000);
    }
    return () => stopSlider();
  }, [isPlaying, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slidesData.length);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section id="events" className="section events-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Exhibitions & Shows</span>
          <h2 className="section-title">Successful Events</h2>
        </div>

        <div className="slider-wrapper">
          <div
            className="slider-container"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {slidesData.map((slide, index) => (
              <div 
                key={slide.id} 
                className={`slide ${index === currentIndex ? 'active' : ''}`}
              >
                <img src={slide.image} alt={slide.alt} className="slide-image" />
              </div>
            ))}

            <button 
              className="slider-btn slider-btn-prev" 
              onClick={handlePrev} 
              aria-label="Previous event slide"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button 
              className="slider-btn slider-btn-next" 
              onClick={handleNext} 
              aria-label="Next event slide"
            >
              <ChevronRight size={24} />
            </button>

            <button 
              className="slider-play-btn"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>

            <div className="slider-dots">
              {slidesData.map((_, index) => (
                <button
                  key={index}
                  className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => handleDotClick(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
