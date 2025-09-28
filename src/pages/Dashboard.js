// src/pages/Dashboard.js
import React from "react";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="page">
        <h2>Welcome Harvester 👋</h2>
        <p>Use the menu to add harvest, view batches, or transfer to aggregator.</p>
      </div>
    </>
  );
}
export default Dashboard;
