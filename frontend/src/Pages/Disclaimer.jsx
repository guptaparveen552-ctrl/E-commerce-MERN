import React from "react";
import "../Styles/infoPages.css";

const Disclaimer = () => (
  <main className="info-page">
    <header className="info-page-header">
      <p className="info-page-eyebrow">QuickShop information</p>
      <h1>Disclaimer</h1>
      <p>
        The information on this site is provided for general shopping
        information. Please review the product details shown on the site before
        placing an order.
      </p>
    </header>

    <section className="info-page-section">
      <h2>Product information</h2>
      <p>
        We work to keep product descriptions, images, prices, and availability
        up to date. Product details and availability may change. If something
        about an item is unclear, contact us using the support information
        provided with your order before purchasing.
      </p>
    </section>
  </main>
);

export default Disclaimer;
