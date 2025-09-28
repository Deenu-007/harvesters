// src/pages/AddHarvest.js
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function AddHarvest() {
  const [herb, setHerb] = useState("Ashwagandha");
  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState(null);
  const [batches, setBatches] = useState(() => {
    // Load existing batches from localStorage
    const saved = localStorage.getItem("batches");
    return saved ? JSON.parse(saved) : [];
  });

  // Save batches to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("batches", JSON.stringify(batches));
  }, [batches]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBatch = {
      id: Date.now(),
      herb,
      quantity,
      date,
      status: "Pending",
      image: file ? file.name : null,
    };

    setBatches([...batches, newBatch]);

    // Reset form
    setQuantity("");
    setDate("");
    setFile(null);
  };

  return (
    <>
      <Navbar />
      <div className="form-container">
        <h2>Add Harvest</h2>
        <form onSubmit={handleSubmit}>
          <label>Herb Name:</label>
          <select value={herb} onChange={(e) => setHerb(e.target.value)}>
            <option value="Ashwagandha">Ashwagandha</option>
          </select>

          <label>Quantity (kg):</label>
          <input
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Upload Image:</label>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button type="submit">Save Harvest</button>
        </form>
      </div>
    </>
  );
}
export default AddHarvest;
