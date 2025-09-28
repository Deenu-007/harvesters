// src/pages/MyBatches.js
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import BatchCard from "../components/BatchCard";

function MyBatches() {
  const [batches, setBatches] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("batches");
    if (saved) {
      setBatches(JSON.parse(saved));
    }
  }, []);

  return (
    <>
      <Navbar />
      <div className="page">
        <h2>My Batches</h2>
        {batches.length === 0 ? (
          <p>No batches added yet.</p>
        ) : (
          batches.map((b) => <BatchCard key={b.id} batch={b} />)
        )}
      </div>
    </>
  );
}
export default MyBatches;
