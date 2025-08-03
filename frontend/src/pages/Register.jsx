import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { createUserApi } from '../api/api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('All fields are required.');
      return;
    }
    try {
            const formData = new FormData();
            formData.append('userName', name);
            formData.append('email', email);
            formData.append('password', password);
            const response= await createUserApi(formData);
            if (response?.data?.success) {
                return toast.success(response?.data?.message)
            }
            else {
                return toast.error(response?.data?.message)
            }
        } catch (err) {
            console.error("Error creating user", err);
            toast.error(err?.response?.data?.message || "Something went wrong. Please try again.");
        }
  };

  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#f9fafb', 
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '32px 16px',
  };

  const boxStyle = {
    border: '1.5px solid #3b82f6', 
    borderRadius: '12px',
    backgroundColor: 'white',
    maxWidth: '400px',
    width: '100%',
    padding: '24px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    boxSizing: 'border-box',
    color: 'black', 
  };

  const headingStyle = {
    color: 'black', 
    fontWeight: '700',
    fontSize: '1.75rem',
    marginBottom: '24px',
    textAlign: 'center',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '16px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    fontSize: '1rem',
    boxSizing: 'border-box',
    outline: 'none',
    color: 'black', 
    backgroundColor: 'white',
    transition: 'border-color 0.3s ease',
  };

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: '#2563eb',
    color: 'black',
    fontWeight: '600',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  };

  return (
    <div style={containerStyle}>
      <form style={boxStyle} onSubmit={submit} noValidate>
        <h2 style={headingStyle}>Register</h2>
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = '#3b82f6')}
          onBlur={(e) => (e.target.style.borderColor = '#d1d5db')}
        />
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = '#3b82f6')}
          onBlur={(e) => (e.target.style.borderColor = '#d1d5db')}
        />
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = '#3b82f6')}
          onBlur={(e) => (e.target.style.borderColor = '#d1d5db')}
        />
        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1d4ed8')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2563eb')}
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
