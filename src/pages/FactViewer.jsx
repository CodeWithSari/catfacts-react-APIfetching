import React, { useState, useEffect } from "react";
import FactCard from "../components/FactCard";
import FactButton from "../components/FactButton";

const FactViewer = () => {
  const [fact, setFact] = useState("");

  const fetchFact = async () => {
    try {
      const res = await fetch("https://catfact.ninja/fact");
      const data = await res.json();
      setFact(data.fact);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Random Cat Fact</h1>
      <FactCard fact={fact} />
      <FactButton onClick={fetchFact} />
    </div>
  );
};

export default FactViewer;
