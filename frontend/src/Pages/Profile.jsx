import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/profile.css";

const Profile = () => {
  const { user, logOut } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const formatOrderDate = (order) => {
    let date = order.createdAt ? new Date(order.createdAt) : null;

    if ((!date || Number.isNaN(date.getTime())) && /^[a-f\d]{24}$/i.test(order._id || "")) {
      date = new Date(parseInt(order._id.slice(0, 8), 16) * 1000);
    }

    return date && !Number.isNaN(date.getTime())
      ? new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date)
      : "Date unavailable";
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchMyOrders = async () => {
      try {
        const res = await fetch("/order/myOrder", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        const data = await res.json();

        if (res.ok) {
          setOrders(Array.isArray(data) ? data : []);
        } else {
          if (res.status === 401) {
            logOut();
            navigate("/login");
          }
          setOrders([]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [user, navigate, logOut]);

  const handleLogout = () =>{
    logOut();
    navigate('/login');
  };

  return (
    <main className="profile-container">
      <section className="profile-summary">
        <div className="profile-avatar" aria-hidden="true">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>
        <div>
          <p className="profile-eyebrow">My account</p>
          <h1>{user?.name || "Profile"}</h1>
          <p>{user?.email}</p>
        </div>
        <button type="button" className="profile-logout" onClick={handleLogout}>
          Logout
        </button>
      </section>

      <section className="profile-section">
        <div className="profile-section-heading">
          <div>
            <p className="profile-eyebrow">Purchase history</p>
            <h2>My Orders</h2>
          </div>
        </div>

        {loading ? (
          <p className="profile-status">Loading your orders...</p>
        ) : orders.length === 0 ? (
          <div className="profile-empty">
            <p>You have not placed any orders yet.</p>
            <Link className="btn" to="/shop">Start Shopping</Link>
          </div>
        ) : (
          <div className="profile-orders">
            {orders.map((order) => (
              <article className="profile-order" key={order._id}>
                <div>
                  <span>OrderId</span>
                  {/* <strong>#{order._id?.slice(-8)}</strong>  if we use this then it will shortened order reference, */ order._id  /* but this will show complete id*/ }
                </div>
                <div>
                  <span>Placed on</span>
                  <strong>{formatOrderDate(order)}</strong>
                </div>
                <div>
                  <span>Total</span>
                  <strong>₹{Number(order.totalAmount || 0).toFixed(2)}</strong>
                </div>
                <span className={`order-status order-status-${order.status || "pending"}`}>
                  {order.status || "pending"}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="profile-section profile-return">
        <div className="profile-section-heading">
          <div>
            <p className="profile-eyebrow">Need to send something back?</p>
            <h2>Returns &amp; Refunds</h2>
          </div>
        </div>
        <p>
          Review the return eligibility rules and contact QuickShop before
          sending an item back.
        </p>
        <div className="profile-return-actions">
          <Link className="btn" to="/return">View Return Policy</Link>
          <a className="profile-email" href="mailto:support@quickshop.com">
            support@quickshop.com
          </a>
        </div>
      </section>
    </main>
  );
};
export default Profile;