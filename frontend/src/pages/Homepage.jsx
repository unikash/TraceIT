import React from "react";

const Homepage = () => {
  const containerStyle = {
    minHeight: "100vh",
    background: "white", // gray-800 to gray-700 to gray-800
    color: "#a0f0f9", // cyan-100-ish
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 24px",
    textAlign: "center",
  };

  const innerBoxStyle = {
    maxWidth: "64rem", // ~1024px
    width: "100%",
  };

  const headingStyle = {
    fontSize: "3rem", // approx text-5xl
    fontWeight: "800",
    color: "black", // cyan-400
    marginBottom: "24px",
    textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
  };

  const paragraphStyle = {
    fontSize: "1.25rem", // text-xl
    color: "black", // slate-300
    marginBottom: "48px",
    lineHeight: 1.6,
  };

  const buttonContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "24px",
  };

  const primaryButtonStyle = {
    padding: "12px 24px",
    backgroundColor: "brown", // cyan-600
    color: "white",
    fontSize: "1.125rem", // text-lg
    fontWeight: "600",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(8,145,178,0.5)",
    textDecoration: "none",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  const secondaryButtonStyle = {
    padding: "12px 24px",
    border: "2px solid #0891b2", // cyan-600
    color: "white", // cyan-400
    backgroundColor: "brown", // cyan-600
    fontSize: "1.125rem",
    fontWeight: "600",
    borderRadius: "12px",
    cursor: "pointer",
    textDecoration: "none",
    transition: "all 0.3s ease",
  };

  const footerTextStyle = {
    marginTop: "80px",
    fontSize: "0.875rem", // text-sm
    color: "black", // slate-400
  };

  // Hover effects cannot be handled with inline styles,
  // so if you want hover, consider CSS or JavaScript event handlers.

  return (
    <div style={containerStyle}>
      <div style={innerBoxStyle}>
        <h1 style={headingStyle}>Welcome to TraceIT</h1>
        <p style={paragraphStyle}>
          A digital forensics web platform for investigating cases, analyzing
          evidence, and tracing cyber footprints.
        </p>

        <div style={buttonContainerStyle}>
          <a
            href="/Login"
            style={primaryButtonStyle}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#0e7490")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#0891b2")
            }
          >
            Login
          </a>
          <a
            href="/Register"
            style={secondaryButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0891b2";
              e.currentTarget.style.color = "white";
              e.currentTarget.style.borderColor = "#0891b2";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#06b6d4";
              e.currentTarget.style.borderColor = "#0891b2";
            }}
          >
            Register Now
          </a>
        </div>

        <p style={footerTextStyle}>
          Powered by TraceIT Digital Forensics Suite - Secure, Precise,
          Trusted.
        </p>
      </div>
    </div>
  );
};

export default Homepage;
