import React, { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const NHomepage = () => {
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
      <h1 className="text-3xl font-bold text-green-600 mb-4">User Homepage</h1>
      <div className="bg-gray-100 p-4 rounded shadow-md">
        <p className="mb-2">👤 <strong>:</strong> {user.email}</p>
        <p>🧑‍💼 <strong>Role:</strong> {user.role}</p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">📝 User Features</h2>
        <ul className="list-disc ml-6 text-gray-700">
          <li>View personal data</li>
          <li>Submit feedback</li>
          <li>Track activity logs</li>
        </ul>
      </div>
    </div>
  );
};

export default NHomepage;
