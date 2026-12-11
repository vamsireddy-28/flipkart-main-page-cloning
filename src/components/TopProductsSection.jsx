import React from 'react';
import { TOP_PRODUCTS_FOR_YOU } from '../data/catalogData';

/**
 * "Top Products for you" horizontal product strip.
 */
function TopProductsSection({ onAddToCart }) {
  return (
    <div id="productdetails3">
      <div className="topDealstext">
        <h2>Top Products for you</h2>
      </div>
      <div id="productdetails3image">
        <div id="imagecontainer">
          {TOP_PRODUCTS_FOR_YOU.map((item) => (
            <div
              key={item.imageClass}
              className={`${item.imageClass} clickable-card`}
              onClick={() => onAddToCart?.({ title: item.title, price: item.price })}
              title={`Add ${item.title} to Cart`}
            />
          ))}
        </div>
        <div id="productdetails3imagespictext">
          {TOP_PRODUCTS_FOR_YOU.map((item) => (
            <div
              key={item.imageClass}
              className="productdetails3imagespic clickable-card"
              onClick={() => onAddToCart?.({ title: item.title, price: item.price })}
            >
              <span className={item.labelClass}>
                {item.title}
                <h5 className="itemprice">{item.price}</h5>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopProductsSection;
