import React from 'react';

/**
 * Reusable horizontal grid of promotional image banners.
 */
function BannerGrid({ id, items }) {
  return (
    <div id={id}>
      {items.map((itemClass) => (
        <div key={itemClass} className={itemClass} />
      ))}
    </div>
  );
}

export default BannerGrid;
