import React, { useContext, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { clearCart } from "../Redux/cartSlice";
import "../Styles/checkout.css";

const Checkout = () => {
  const {user} = useContext(AuthContext);
  const dispatch = useDispatch();
  const cartItems = useSelector((state)=>state.cart.cartItems);
  const nevigate = useNavigate();

  const [address, setAddress] = useState({fullName:'', street:'', city:'', postalCode:'', country:''});

  const totalPrice = cartItems.reduce((acc,item)=>acc+ item.price*item.quantity,0);

  const handlePayMent = async () => {
    try{
      const orderRes = await fetch('/payment/order',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({amount:totalPrice})
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        // Razorpay unconfigured exception handler
        const fallback = window.confirm("Razorpay keys unconfigured on backend. Use Student Bypass Mode to place test order?");
        if (fallback) {
          return bypassPayment();
        } else {
          return alert("Payment failed to initialize");
        }
      }

      const options = {
        key: 'rzp_test_dummykey123', // Student dummy fallback
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'ShopNest',
        description: 'Test Transaction',
        order_id: orderData.id,
        handler: async function (response) {
          const verifyRes = await fetch('/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response)
          });
          if(verifyRes.ok){
            const saveOrderRes = await fetch('/order' , {
              method:'POST',
              headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${user.token}`
              },
              body: JSON.stringify({
                items: cartItems,
                totalAmount: totalPrice,
                address,
                paymentId: response.razorpay_payment_id
              })
            });
             if (saveOrderRes.ok) {
              dispatch(clearCart());
              nevigate('/ordersuccess');
            } else {
              alert('Order saving failed');
            }
          } else {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: address.fullName,
          email: user?.email,
          contact: '9999999999'
        },
        theme: {
          color: '#f97316'
        }
      };
      
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error(error);
    }
  };


   const bypassPayment = async () => {
    const saveOrderRes = await fetch('/order', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`
      },
      body: JSON.stringify({
        items: cartItems,
        totalAmount: totalPrice,
        address,
        paymentId: 'bypass_txn_' + Date.now()
      })
    });
    if (saveOrderRes.ok) {
      dispatch(clearCart());
      nevigate('/ordersuccess');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first");
      nevigate('/login');
      return;
    }
    handlePayMent();
  };

  return(
    <div className="checkout-container">
      <h2>Checkout</h2>
      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="shipping-form">
          <h3>Shipping Address</h3>
          <div className="checkout-field">
            <label htmlFor="fullName">Full Name</label>
            <input id="fullName" type="text" placeholder="Enter your full name" required value={address.fullName} onChange={(e) => setAddress({...address, fullName: e.target.value})} />
          </div>
          <div className="checkout-field checkout-field-full">
            <label htmlFor="street">Street Address</label>
            <input id="street" type="text" placeholder="House number and street" required value={address.street} onChange={(e) => setAddress({...address, street: e.target.value})} />
          </div>
          <div className="checkout-field">
            <label htmlFor="city">City</label>
            <input id="city" type="text" placeholder="City" required value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} />
          </div>
          <div className="checkout-field">
            <label htmlFor="postalCode">Postal Code</label>
            <input id="postalCode" type="text" placeholder="Postal code" required value={address.postalCode} onChange={(e) => setAddress({...address, postalCode: e.target.value})} />
          </div>
          <div className="checkout-field checkout-field-full">
            <label htmlFor="country">Country</label>
            <input id="country" type="text" placeholder="Country" required value={address.country} onChange={(e) => setAddress({...address, country: e.target.value})} />
          </div>
          <div className="checkout-summary">
            <h4>Total to Pay: ₹{totalPrice.toFixed(2)}</h4>
            <button type="submit" className="btn">Pay Now</button>
          </div>
        </form>
      </div>
    </div>
  );
};


export default Checkout;