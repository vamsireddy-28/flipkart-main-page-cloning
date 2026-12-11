import React from 'react';

/**
 * Reusable 7-column product strip section used for Mobiles, Furniture Bestsellers, and Home Essentials.
 */
function ProductStrip({
  id,
  textId,
  headingId,
  heading,
  containerId,
  textContainerId,
  textItemClass,
  items,
  onAddToCart,
}) {
  return (
    <div id={id}>
      <div id={textId}>
        <h5 id={headingId}>{heading}</h5>
      </div>
      <div id={containerId}>
        {items.map((item) => (
          <div
            key={item.imageClass}
            className={`${item.imageClass} clickable-card`}
            onClick={() => onAddToCart?.({ title: item.title, price: item.price })}
            title={`Add ${item.title} to Cart`}
          />
        ))}
      </div>
      <div id={textContainerId}>
        {items.map((item) => (
          <div
            key={item.imageClass}
            className={`${textItemClass} clickable-card`}
            onClick={() => onAddToCart?.({ title: item.title, price: item.price })}
          >
            <h6>
              {item.title}
              <br />
              <span>{item.price}</span>
            </h6>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductStrip;
