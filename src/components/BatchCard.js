// src/components/BatchCard.js
import React from "react";

function BatchCard({ batch }) {
  return (
    <div className="batch-card">
      <h3>{batch.herb}</h3>
      <p><strong>Quantity:</strong> {batch.quantity}</p>
      <p><strong>Date:</strong> {batch.date}</p>
      <p><strong>Status:</strong> {batch.status}</p>
    </div>
  );
}

export default BatchCard;
