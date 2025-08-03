import React, { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ email: '', role: '' });

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
    } else {
      const decoded = jwtDecode(token);
      setUser({ email: decoded.email, role: decoded.role });
    }
  }, [navigate]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Admin Dashboard</h1>
      <div className="bg-gray-100 p-4 rounded shadow-md">
        <p className="mb-2">👤 <strong>Email:</strong> {user.email}</p>
        <p>🛡️ <strong>Role:</strong> {user.role}</p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">📊 Admin Actions</h2>
        <ul className="list-disc ml-6 text-gray-700">
          <li>View system metrics</li>
          <li>Manage users and roles</li>
          <li>Review data logs</li>
          <li>Export reports</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
