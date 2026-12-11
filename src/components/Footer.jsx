import React from 'react';
import { FOOTER_BOTTOM_LINKS, FOOTER_COLUMNS } from '../data/catalogData';

/**
 * Flipkart dark footer with link columns, registered office info, social links, and payment methods.
 */
function Footer({ onNotify }) {
  return (
    <footer id="Flipkartdetail">
      <div id="Flipkartdetail1">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title} className="Flipkartdetail1info">
            <span className="maininfo">{col.title}</span>
            <br />
            <span>
              {col.links.map((linkText) => (
                <h5 key={linkText} onClick={() => onNotify?.(`Opened ${linkText}`)}>
                  {linkText}
                </h5>
              ))}
            </span>
          </div>
        ))}

        <div className="Flipkartdetail1infos">
          <span className="maininfo">MAIL US:</span>
          <span>
            <h5>Flipkart Internet Private Limited,</h5>
            <h5>Buildings Alyssa, Begonia &amp;</h5>
            <h5>Clove Embassy Tech Village,</h5>
            <h5>Outer Ring Road, Devarabeesanagalli Village,</h5>
            <h5>Bengaluru, 560103,</h5>
            <h5>Karnataka, India</h5>
            <span className="maininfo" style={{ marginTop: '10px', marginBottom: '2px' }}>
              Social:
            </span>
            <div className="footer-social-icons">
              <i className="fa-brands fa-facebook" aria-label="Facebook" />
              <i className="fa-brands fa-square-x-twitter" aria-label="X" />
              <i className="fa-solid fa-square-caret-right" aria-label="YouTube" />
              <i className="fa-brands fa-instagram" aria-label="Instagram" />
            </div>
          </span>
        </div>

        <div className="Flipkartdetail1info">
          <span className="maininfo">REGISTERED OFFICE ADDRESS:</span>
          <br />
          <span>
            <h5>Flipkart Internet Private Limited,</h5>
            <h5>Buildings Alyssa, Begonia &amp;</h5>
            <h5>Clove Embassy Tech Village,</h5>
            <h5>Outer Ring Road, Devarabeesanagalli Village,</h5>
            <h5>Bengaluru, 560103,</h5>
            <h5>Karnataka, India</h5>
            <h5>CIN : U51109KA2012PTC066107</h5>
            <h5>
              Telephone:{' '}
              <span className="contact">044-45614700</span> /{' '}
              <span className="contact">044-67415800</span>
            </h5>
          </span>
        </div>
      </div>

      <div id="Flipkartdetail2">
        <div id="Flipkartdetail2sub">
          <div id="maincontainer">
            {FOOTER_BOTTOM_LINKS.map((item) => (
              <div
                key={item.label}
                className="content"
                style={{ cursor: 'pointer' }}
                onClick={() => onNotify?.(`Opened ${item.label}`)}
              >
                <h6>
                  <i className={item.iconClass} /> {item.label}
                </h6>
              </div>
            ))}
          </div>
          <div id="subcontainer">
            <div className="content2">
              <h6>
                <i className="fa-solid fa-copyright" /> 2007-2025 Flipkart.com
              </h6>
            </div>
            <div className="content3">
              <div className="imagelast" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
