import React, { useState } from 'react';
import { LoginUserApi } from '../api/api';
import toast from 'react-hot-toast';
import { jwtDecode } from 'jwt-decode';

const LoginUser = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    if (!email || !password) {
      return toast.error("Enter all fields");
    }
    try {
      const data = {
        email: email,
        password: password,
      };
      const response = await LoginUserApi(data);
      if (response?.data?.success) {
        localStorage.setItem("token", response?.data?.token);
        toast.success(response?.data?.message);
        const decode = jwtDecode(response?.data?.token);
        if (decode.role === "user") {
          setTimeout(() => {
            return (window.location.href = "/homepage");
          }, 1000);
        } else {
          setTimeout(() => {
            return (window.location.href = "/dashboard");
          }, 1000);
        }
        return;
      } else {
        return toast.error(response?.data?.message);
      }
    } catch (err) {
      return toast.error(err?.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white font-mono">
      <div className="bg-slate-800 border border-gray-700 shadow-2xl rounded-xl p-10 w-full max-w-md">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-cyan-400 mb-2 tracking-wide uppercase">
          Access TraceIT Investigation Suite
        </h2>
        <p className="text-sm text-center text-slate-300 mb-8 italic">
          Secure access for authorized personnel only
        </p>

        <form className="space-y-6">
          <input
            type="text"
            name="email"
            value={email}
            className="w-full bg-gray-900 text-white border border-gray-600 rounded-md p-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="investigator@traceit.com"
          />
          <input
            type="password"
            name="password"
            value={password}
            className="w-full bg-gray-900 text-white border border-gray-600 rounded-md p-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </form>

        <div className="mt-6">
          <button
            onClick={submit}
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold tracking-wide rounded-md w-full py-2 transition duration-300"
          >
            Authenticate & Access
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          TraceIT © 2025 • Digital Evidence Security Platform
        </div>
      </div>
    </div>
  );
};

export default LoginUser;
