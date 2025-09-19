import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => (
  <div style={{ textAlign: "center", marginTop: "100px" }}>
    <h1>Welcome to Cat Facts App </h1>
    <p>Learn fun random cat facts every time you click the button!</p>
    <Link 
      to="/fact-viewer" 
      style={{
        display: "inline-block",
        marginTop: "20px",
        padding: "10px 20px",
        background: "#ff6b81",
        color: "white",
        borderRadius: "5px",
        textDecoration: "none",
        fontWeight: "bold"
      }}
    >
      Go to Fact Viewer
    </Link>
  </div>
);

export default LandingPage;
