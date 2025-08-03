import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const handleSubmit = (e) => {
  e.preventDefault();
  Navigate('/NHomepage')
}
const FormData = () => {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    const { name, password } = formData;
    if (!name || !password) {
      toast.error("Please enter both name and password");
      return;
    }
    toast.success(`Welcome, ${name}!`);
  };

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px 16px",
    color: "black",
  };

  const formStyle = {
    border: "1.5px solid #3b82f6",
    borderRadius: "16px",
    backgroundColor: "white",
    maxWidth: "400px",
    width: "100%",
    padding: "24px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    boxSizing: "border-box",
  };

  const headingStyle = {
    fontWeight: "600",
    fontSize: "1.25rem",
    marginBottom: "16px",
    color: "#2563eb",
    textAlign: "center",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "16px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    fontSize: "1rem",
    boxSizing: "border-box",
    outline: "none",
    color: "black",
    backgroundColor: "white",
    transition: "border-color 0.3s ease",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    fontWeight: "600",
    fontSize: "1rem",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={submit} style={formStyle} noValidate>
        <h2 style={headingStyle}>Login</h2>

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#1d4ed8")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#2563eb")
          }
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormData;
