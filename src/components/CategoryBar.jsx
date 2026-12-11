import React from 'react';
import { CATEGORIES } from '../data/catalogData';

/**
 * Horizontal category navigation bar with hover dropdown menus.
 */
function CategoryBar({ onSelectCategory }) {
  return (
    <div id="Product">
      {CATEGORIES.map((category) => (
        <div
          key={category.id}
          className={`productimages${category.id === 'image8' ? ' align-right' : ''}`}
          onClick={() => {
            if (!category.subItems && onSelectCategory) {
              onSelectCategory(category.label);
            }
          }}
        >
          <div id={category.id} />
          {category.subItems ? (
            <ul>
              <li>
                <a
                  href={`#${category.id}`}
                  id={category.linkId}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory?.(category.label.replace('▼', '').trim());
                  }}
                >
                  {category.label}
                </a>
                <ul>
                  <li>
                    <ul>
                      {category.nestedItems.map((nestedLabel) => (
                        <li key={nestedLabel}>
                          <a
                            href="#category"
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectCategory?.(nestedLabel);
                            }}
                          >
                            {nestedLabel}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                  {category.subItems.map((subLabel) => (
                    <li key={subLabel}>
                      <a
                        href="#category"
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectCategory?.(subLabel);
                        }}
                      >
                        {subLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          ) : (
            <span id={category.spanId}>{category.label}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default CategoryBar;
