import React from "react";

const FactCard = ({ fact }) => (
  <div style={{
    background: "#ffe3e3",
    padding: "20px",
    margin: "20px auto",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
  }}>
    {fact}
  </div>
);

export default FactCard;
