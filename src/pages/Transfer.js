// src/pages/Transfer.js
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { aggregators } from "../data";

function Transfer() {
  const [batches, setBatches] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [selectedAgg, setSelectedAgg] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("batches");
    if (saved) {
      setBatches(JSON.parse(saved));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updated = batches.map((b) =>
      b.id.toString() === selectedBatch
        ? { ...b, status: `Sent to ${selectedAgg}` }
        : b
    );

    setBatches(updated);
    localStorage.setItem("batches", JSON.stringify(updated));
    setSelectedBatch("");
    setSelectedAgg("");
  };

  return (
    <>
      <Navbar />
      <div className="form-container">
        <h2>Transfer Batch</h2>
        <form onSubmit={handleSubmit}>
          <label>Select Batch:</label>
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            required
          >
            <option value="">-- Select --</option>
            {batches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.herb} - {b.quantity} ({b.status})
              </option>
            ))}
          </select>

          <label>Select Aggregator:</label>
          <select
            value={selectedAgg}
            onChange={(e) => setSelectedAgg(e.target.value)}
            required
          >
            <option value="">-- Select --</option>
            {aggregators.map((a, i) => (
              <option key={i} value={a}>
                {a}
              </option>
            ))}
          </select>

          <button type="submit">Send</button>
        </form>
      </div>
    </>
  );
}
export default Transfer;
