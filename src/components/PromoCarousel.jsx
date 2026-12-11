import React, { useEffect, useState } from 'react';
import { PROMO_IMAGES } from '../data/catalogData';

/**
 * Auto-advancing promotional banner carousel with previous/next navigation buttons.
 */
function PromoCarousel() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % PROMO_IMAGES.length);
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + PROMO_IMAGES.length) % PROMO_IMAGES.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % PROMO_IMAGES.length);
  };

  return (
    <div
      id="displaypromos"
      style={{
        backgroundImage: `url("/assets/images/promontion/${PROMO_IMAGES[slideIndex]}.webp")`,
      }}
    >
      <button
        type="button"
        className="buttons"
        onClick={handlePrev}
        aria-label="Previous promotion"
      >
        &lt;
      </button>
      <button
        type="button"
        className="buttons"
        onClick={handleNext}
        aria-label="Next promotion"
      >
        &gt;
      </button>
    </div>
  );
}

export default PromoCarousel;
