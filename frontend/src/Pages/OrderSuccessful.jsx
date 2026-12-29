import React from "react";
import { Link } from "react-router-dom";
import "../Styles/orderSuccessful.css";

const OrderSuccessful = () => {
  return (
    <main className="order-success-container">
      <section className="order-success-card" aria-labelledby="order-success-title">
        <div className="success-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" role="img">
            <path d="M5 12.5l4.2 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="order-success-eyebrow">Order confirmed</p>
        <h1 id="order-success-title">Thank you for your purchase!</h1>
        <p className="order-success-message">
          Your order has been placed successfully. We will send you updates as it is processed.
        </p>
        
        </div>
        <div className="order-success-actions">
          <Link className="btn" to="/">Continue Shopping</Link>
          <Link className="order-success-link" to="/cart">View Cart</Link>
        </div>
      </section>
    </main>
  );
};

export default OrderSuccessful;