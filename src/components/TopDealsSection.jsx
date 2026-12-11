import React from 'react';
import { TOP_DEALS } from '../data/catalogData';

/**
 * Top Deals showcase section paired with the right-hand fashion promo banner.
 */
function TopDealsSection({ onAddToCart }) {
  return (
    <div id="productdetails1">
      <div id="productdetails1main">
        <div className="topDealstext">
          <h2>Top Deals</h2>
        </div>
        <div id="productdetails1frist">
          <div id="productdetails1frist_frist">
            {TOP_DEALS.map((deal) => (
              <div
                key={deal.imageId}
                className="images clickable-card"
                onClick={() => onAddToCart?.({ title: deal.title, price: deal.price })}
                title={`Add ${deal.title} to Cart`}
              >
                <div id={deal.imageId} />
              </div>
            ))}
          </div>
          <div id="productdetails1frist_second">
            {TOP_DEALS.map((deal) => (
              <div
                key={deal.imageId}
                className="imagesname clickable-card"
                onClick={() => onAddToCart?.({ title: deal.title, price: deal.price })}
              >
                <span>
                  <p className={deal.nameClass} id={deal.nameId}>
                    {deal.title}
                  </p>
                  <h5 className={deal.priceClass} id={deal.priceId}>
                    {deal.price}
                  </h5>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div id="productdetails1secound">
        <div id="productdetails1secoundimage" />
      </div>
    </div>
  );
}

export default TopDealsSection;
