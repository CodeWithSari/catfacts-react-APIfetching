import React from "react";

const FactButton = ({ onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: "10px 20px",
      border: "none",
      borderRadius: "5px",
      background: "#ff6b81",
      color: "white",
      cursor: "pointer",
      fontSize: "16px"
    }}
  >
    New Fact
  </button>
);

export default FactButton;
