import React, { useMemo, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import CategoryBar from './components/CategoryBar';
import PromoCarousel from './components/PromoCarousel';
import TopDealsSection from './components/TopDealsSection';
import BannerGrid from './components/BannerGrid';
import TopProductsSection from './components/TopProductsSection';
import FestiveDelights from './components/FestiveDelights';
import ProductStrip from './components/ProductStrip';
import BrandDirectory from './components/BrandDirectory';
import Footer from './components/Footer';
import {
  BANNER_GRIDS,
  FESTIVE_DELIGHTS_ROWS,
  FURNITURE_STRIP,
  HOME_ESSENTIALS_STRIP,
  MOBILES_STRIP,
  TOP_DEALS,
  TOP_PRODUCTS_FOR_YOU,
} from './data/catalogData';

const CATEGORY_SECTION_MAP = {
  'Mobiles & Tablets': 'productdetail6',
  Electronics: 'productdetails1',
  'Homes & Furniture': 'productdetail7',
  'TVs & Appliances': 'productdetails1',
};

/**
 * Root Flipkart storefront application composed of modular React components.
 */
function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loginMode, setLoginMode] = useState(null);
  const [loginInput, setLoginInput] = useState('');
  const [userLabel, setUserLabel] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2500);
  };

  const searchableCatalog = useMemo(
    () => [
      ...TOP_DEALS.map((item) => ({ title: item.title, price: item.price, sectionId: 'productdetails1' })),
      ...TOP_PRODUCTS_FOR_YOU.map((item) => ({ title: item.title, price: item.price, sectionId: 'productdetails3' })),
      ...FESTIVE_DELIGHTS_ROWS.flat().map((item) => ({ title: item.title, price: item.offer, sectionId: 'productdetails5' })),
      ...MOBILES_STRIP.items.map((item) => ({ title: item.title, price: item.price, sectionId: MOBILES_STRIP.id })),
      ...FURNITURE_STRIP.items.map((item) => ({ title: item.title, price: item.price, sectionId: FURNITURE_STRIP.id })),
      ...HOME_ESSENTIALS_STRIP.items.map((item) => ({ title: item.title, price: item.price, sectionId: HOME_ESSENTIALS_STRIP.id })),
    ],
    []
  );

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return searchableCatalog.filter((item) => item.title.toLowerCase().includes(query)).slice(0, 8);
  }, [searchQuery, searchableCatalog]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.title === product.title);
      if (existing) {
        return prev.map((item) =>
          item.title === product.title ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added "${product.title}" to Cart`);
  };

  const handleUpdateQty = (title, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.title === title ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleSelectSearchResult = (item) => {
    setSearchQuery('');
    const target = document.getElementById(item.sectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast(`Showing ${item.title} (${item.price})`);
  };

  const handleSelectCategory = (categoryName) => {
    const targetId = CATEGORY_SECTION_MAP[categoryName];
    if (targetId) {
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast(`Browsing ${categoryName}`);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleaned = loginInput.trim();
    if (!cleaned) return;
    setUserLabel(cleaned.slice(0, 12));
    setLoginMode(null);
    setLoginInput('');
    showToast(`Signed in as ${cleaned}`);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSelectSearchResult={handleSelectSearchResult}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenLogin={(mode) => setLoginMode(mode)}
        userLabel={userLabel}
        onNotify={showToast}
      />

      <div id="mainproductdetails">
        <CategoryBar onSelectCategory={handleSelectCategory} />
        <PromoCarousel />
        <div id="saledeals" />
        <TopDealsSection onAddToCart={handleAddToCart} />
        <BannerGrid id={BANNER_GRIDS.row2.id} items={BANNER_GRIDS.row2.items} />
        <TopProductsSection onAddToCart={handleAddToCart} />
        <BannerGrid id={BANNER_GRIDS.row4.id} items={BANNER_GRIDS.row4.items} />
        <FestiveDelights onAddToCart={handleAddToCart} />
        <ProductStrip {...MOBILES_STRIP} onAddToCart={handleAddToCart} />
        <ProductStrip {...FURNITURE_STRIP} onAddToCart={handleAddToCart} />
        <BannerGrid id={BANNER_GRIDS.row8.id} items={BANNER_GRIDS.row8.items} />
        <BannerGrid id={BANNER_GRIDS.row9.id} items={BANNER_GRIDS.row9.items} />
        <BannerGrid id={BANNER_GRIDS.row10.id} items={BANNER_GRIDS.row10.items} />
        <BannerGrid id={BANNER_GRIDS.row11.id} items={BANNER_GRIDS.row11.items} />
        <ProductStrip {...HOME_ESSENTIALS_STRIP} onAddToCart={handleAddToCart} />
        <BrandDirectory />
        <Footer onNotify={showToast} />
      </div>

      {cartOpen && (
        <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer-header">
              <h3>My Cart ({totalCartCount})</h3>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                style={{ background: 'none', border: 'none', color: 'white', fontSize: '20px', cursor: 'pointer' }}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>
            <div className="cart-drawer-body">
              {cartItems.length === 0 ? (
                <p style={{ color: '#555', marginTop: '20px' }}>
                  Your cart is empty. Click any product card to add it to your cart.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.title} className="cart-item-row">
                    <div>
                      <strong>{item.title}</strong>
                      <div style={{ fontSize: '13px', color: '#388e3c' }}>{item.price}</div>
                    </div>
                    <div className="cart-qty-controls">
                      <button
                        type="button"
                        className="cart-qty-btn"
                        onClick={() => handleUpdateQty(item.title, -1)}
                      >
                        -
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        className="cart-qty-btn"
                        onClick={() => handleUpdateQty(item.title, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="cart-drawer-footer">
                <button
                  type="button"
                  onClick={() => setCartItems([])}
                  style={{ background: 'none', border: 'none', color: '#2874f0', cursor: 'pointer' }}
                >
                  Clear Cart
                </button>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => {
                    setCartItems([]);
                    setCartOpen(false);
                    showToast('Order placed successfully!');
                  }}
                >
                  Place Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {loginMode && (
        <div className="modal-overlay" onClick={() => setLoginMode(null)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>{loginMode === 'signup' ? 'Sign Up' : 'Login'}</h3>
              <button
                type="button"
                onClick={() => setLoginMode(null)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
                aria-label="Close login modal"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleLoginSubmit}>
              <input
                type="text"
                placeholder="Enter Email / Mobile number or Name"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                autoFocus
              />
              <button type="submit" className="primary-btn" style={{ width: '100%' }}>
                {loginMode === 'signup' ? 'Create Account' : 'Continue'}
              </button>
            </form>
          </div>
        </div>
      )}

      {toastMessage && <div className="toast-banner">{toastMessage}</div>}
    </>
  );
}

export default App;
