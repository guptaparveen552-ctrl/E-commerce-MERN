import React, {useEffect, useState, useContext} from "react";
import { AuthContext } from "../context/AuthContext";

const AdminOrders = () => {
  const {user} = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(()=>{

    const fetchOrders = async () => {
      const res = await fetch('/order', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      const data = await res.json();
      setOrders(Array.isArray(data)?data:[]);
    };
    fetchOrders()
  },[user]);

  const updateStatus = async (id,status) => {
    try {
      const res = await fetch(`/order/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setOrders(currentOrders =>
          currentOrders.map(order => order._id === id ? { ...order, status } : order)
        );
      } else {
        const data = await res.json();
        alert(data.message || 'Unable to update order status.');
      }
    } catch (error) {
      console.error('Unable to update order status:', error);
      alert('Unable to update order status. Please try again.');
    }
  }

  return(
      <div className="admin-management" style={containerStyle}>
      <style>{`
        .admin-management { box-sizing: border-box; width: min(100% - 32px, 1200px); min-width: 0; }
        .admin-table-wrap { min-width: 0; }
        .admin-table { width: 100%; }
        @media (max-width: 640px) {
          .admin-management { width: calc(100% - 24px); margin: 20px auto !important; padding: 16px !important; }
          .admin-management > h2 { margin: 0 0 16px !important; font-size: 1.65rem; }
          .admin-table-wrap { overflow: visible !important; }
          .admin-table, .admin-table tbody { display: block; }
          .admin-table thead { display: none; }
          .admin-table tr.admin-table-row { display: block; margin-bottom: 12px; padding: 4px 12px; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; }
          .admin-table td.admin-table-cell { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; min-width: 0; padding: 10px 0; text-align: right; overflow-wrap: anywhere; }
          .admin-table td.admin-table-cell::before { flex: 0 0 74px; color: #a1a1aa; content: attr(data-label); font-size: 0.75rem; font-weight: 600; text-align: left; }
          .admin-table select { max-width: 100%; }
        }
      `}</style>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Manage Orders</h2>
      <div className="admin-table-wrap" style={{ overflowX: 'auto' }}>
        <table className="admin-table" style={tableStyle}>
          <thead>
            <tr style={rowStyle}>
              <th style={thStyle}>ORDER ID</th>
              <th style={thStyle}>USER</th>
              <th style={thStyle}>TOTAL</th>
              <th style={thStyle}>DATE</th>
              <th style={thStyle}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id} className="admin-table-row" style={rowStyle}>
                <td className="admin-table-cell" data-label="Order ID" style={tdStyle}>{order._id.substring(0, 8)}...</td>
                <td className="admin-table-cell" data-label="User" style={tdStyle}>{order.userId?.name || 'Deleted User'}</td>
                <td className="admin-table-cell" data-label="Total" style={tdStyle}>₹{Number(order.totalAmount ?? 0).toFixed(2)}</td>
                <td className="admin-table-cell" data-label="Date" style={tdStyle}>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="admin-table-cell" data-label="Status" style={tdStyle}>
                  <select 
                    value={order.status} 
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    style={{ background: '#09090b', color: '#fff', padding: '6px', border: '1px solid #27272a', borderRadius: '4px', outline: 'none' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="shipping">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const containerStyle = { maxWidth: '1200px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', color: '#fafafa' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const rowStyle = { borderBottom: '1px solid rgba(255,255,255,0.1)' };
const thStyle = { padding: '15px', textAlign: 'left', color: '#a1a1aa', fontSize: '0.9rem' };
const tdStyle = { padding: '15px', textAlign: 'left' };

export default AdminOrders;