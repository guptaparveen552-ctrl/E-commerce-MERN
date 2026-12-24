import React from "react";
import "../Styles/infoPages.css";

const ReturnPolicy = () => (
  <main className="info-page">
    <header className="info-page-header">
      <p className="info-page-eyebrow">Help with an order</p>
      <h1>Return Policy</h1>
      <p>
        If you are not satisfied with your purchase, please contact us before
        sending an item back.
      </p>
    </header>

    <section className="info-page-section">
      <h2>Before starting a return</h2>
      <p>
        Contact our support team at{" "}
        <a href="mailto:support@quickshop.com">support@quickshop.com</a>{" "}
        with your order number and the reason for the return. Please do not
        return an item until return instructions are confirmed by our team.
      </p>
    </section>

    <section className="info-page-section">
      <h2>Items eligible for return</h2>
      <p>
        Products must be unused, in their original packaging, and include all
        accessories, labels, manuals, and other items supplied with the
        order. Items damaged by misuse, altered products, and personal or
        hygiene items may not be eligible for return.
      </p>
    </section>

    <section className="info-page-section">
      <h2>Refunds and exchanges</h2>
      <p>
        Approved returns may be refunded to the original payment method or
        exchanged, depending on product availability and the reason for the
        return. Refund processing times may vary after the returned item is
        received and inspected.
      </p>
    </section>

    <section className="info-page-section">
      <h2>Damaged or incorrect items</h2>
      <p>
        If your order arrives damaged or contains the wrong item, notify us as
        soon as possible with clear photos and your order number. We will
        review the issue and provide the next steps.
      </p>
    </section>
  </main>
);

export default ReturnPolicy;
