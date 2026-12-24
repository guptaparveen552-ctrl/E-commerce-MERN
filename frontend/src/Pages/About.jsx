import React from "react";
import "../Styles/infoPages.css";

const About = () => (
  <main className="info-page">
    <header className="info-page-header">
      <p className="info-page-eyebrow">About QuickShop</p>
      <h1>Everyday shopping, made simple.</h1>
      <p>
        QuickShop is an online store for discovering products for everyday
        needs. Browse our catalog, explore product details, and find items
        that work for you.
      </p>
    </header>

    <section className="info-page-section">
      <h2>Our focus</h2>
      <p>
        We aim to make the shopping experience clear and straightforward, with
        product information available as you browse. If you have a question
        about an item or an order, please use the support contact provided with
        your order.
      </p>
    </section>
  </main>
);

export default About;