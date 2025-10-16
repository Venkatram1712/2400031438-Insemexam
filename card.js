import React from "react";

const Card = ({ children }) => {
  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "16px",
    margin: "12px 0",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#fff",
  };

  return <div style={cardStyle}>{children}</div>;
};


