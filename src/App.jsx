import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import FactViewer from "./pages/FactViewer";

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<LandingPage />} />

 
      <Route path="/fact-viewer" element={<FactViewer />} />
    </Routes>
  );
}

export default App;
