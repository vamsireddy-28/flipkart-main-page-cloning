import React from 'react';
import { FESTIVE_DELIGHTS_ROWS } from '../data/catalogData';

/**
 * Festive Home Delights 2x2 product grid paired with the featured smartphone banner.
 */
function FestiveDelights({ onAddToCart }) {
  return (
    <div id="productdetails5">
      <div id="productdetails5container">
        <div id="productdetails5text">Festive Home Delights</div>
        {FESTIVE_DELIGHTS_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="productdetails5containerinner">
            {row.map((card) => (
              <div
                key={card.imageClass}
                className="productdetails5pics clickable-card"
                onClick={() => onAddToCart?.({ title: card.title, price: card.offer })}
                title={`Add ${card.title} to Cart`}
              >
                <div className={card.imageClass} />
                <div className="picname">
                  <h5>{card.title}</h5>
                  <span className="product5offer">{card.offer}</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div id="productdetails5image" />
    </div>
  );
}

export default FestiveDelights;
