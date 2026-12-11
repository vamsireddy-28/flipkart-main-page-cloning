import React, { useState } from 'react';
import { LOGIN_MENU_ITEMS, MORE_MENU_ITEMS } from '../data/catalogData';

/**
 * Top fixed navigation bar with logo, live search suggestions, login menu, cart badge, and options.
 */
function Navbar({
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectSearchResult,
  cartCount,
  onOpenCart,
  onOpenLogin,
  userLabel,
  onNotify,
}) {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <nav id="navbar">
      <a href="#mainproductdetails" id="logo">
        <div id="logoinner" />
      </a>

      <div id="searchingbar">
        <div id="searchicon">
          <i id="iconsearch" className="fa-solid fa-magnifying-glass" />
        </div>
        <div id="insidesearch">
          <input
            type="text"
            placeholder="Search for Product,Brands and More"
            id="searchtext"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search for Products, Brands and More"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
        {searchQuery.trim() && (
          <div className="search-suggestions">
            {searchResults.length > 0 ? (
              searchResults.map((item) => (
                <div
                  key={`${item.sectionId}-${item.title}`}
                  className="search-suggestion-item"
                  onClick={() => onSelectSearchResult(item)}
                >
                  <span>{item.title}</span>
                  <span className="search-suggestion-meta">{item.price}</span>
                </div>
              ))
            ) : (
              <div className="search-suggestion-item">
                <span>No matching products found for &ldquo;{searchQuery}&rdquo;</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div
        id="login"
        onMouseEnter={() => setLoginOpen(true)}
        onMouseLeave={() => setLoginOpen(false)}
      >
        <div className="dropdown">
          <button
            type="button"
            className="dropbtn"
            onClick={() => onOpenLogin('login')}
          >
            <i className="fa-solid fa-user" /> {userLabel || 'Login'}{' '}
            <i className="fa-solid fa-caret-down" />
          </button>
          <div
            className="dropdown-content"
            style={loginOpen ? { display: 'block' } : undefined}
          >
            <p style={{ padding: '10px' }}>
              New customer?{' '}
              <span className="signup" onClick={() => onOpenLogin('signup')}>
                Sign Up
              </span>
            </p>
            {LOGIN_MENU_ITEMS.map((item) => (
              <a
                key={item.label}
                href="#login"
                onClick={(e) => {
                  e.preventDefault();
                  setLoginOpen(false);
                  onNotify?.(`Opened ${item.label}`);
                }}
              >
                <i className={item.iconClass} /> {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div id="cart" onClick={onOpenCart} role="button" tabIndex={0}>
        <i className="fa-solid fa-cart-arrow-down" />
        <span id="carttext">Cart</span>
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </div>

      <div
        id="Becomeaseller"
        onClick={() => onNotify?.('Become a Seller portal opened')}
        role="button"
        tabIndex={0}
      >
        <i className="fa-solid fa-store" />
        <span id="storelogotext">Become a seller</span>
      </div>

      <div id="dots">
        <div className="dropdown">
          <button type="button" className="dropbtn" aria-label="More options">
            <i className="fa-solid fa-ellipsis-vertical" />
          </button>
          <div className="dropdown-content">
            {MORE_MENU_ITEMS.map((item) => (
              <a
                key={item.label}
                href="#more"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.(`Opened ${item.label}`);
                }}
              >
                <i className={item.iconClass} /> {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
