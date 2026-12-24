import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminUsers = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch('/auth/users', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    };
    fetchUsers();
  }, [user]);

  return (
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
        }
      `}</style>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>User Directory</h2>
      <div className="admin-table-wrap" style={{ overflowX: 'auto' }}>
        <table className="admin-table" style={tableStyle}>
          <thead>
            <tr style={rowStyle}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>NAME</th>
              <th style={thStyle}>EMAIL</th>
              <th style={thStyle}>ROLE</th>
              <th style={thStyle}>JOINED</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id} className="admin-table-row" style={rowStyle}>
                <td className="admin-table-cell" data-label="ID" style={tdStyle}>{user._id.substring(0, 8)}...</td>
                <td className="admin-table-cell" data-label="Name" style={tdStyle}>{user.name}</td>
                <td className="admin-table-cell" data-label="Email" style={tdStyle}>{user.email}</td>
                <td className="admin-table-cell" data-label="Role" style={tdStyle}>
                  <span style={{ background: user.role === 'admin' ? 'rgba(234,88,12,0.2)' : 'rgba(16,185,129,0.2)', color: user.role === 'admin' ? '#f97316' : '#10b981', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                    {user.role.toUpperCase()}
                  </span>
                </td>
                <td className="admin-table-cell" data-label="Joined" style={tdStyle}>{new Date(user.createdAt).toLocaleDateString()}</td>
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

export default AdminUsers;