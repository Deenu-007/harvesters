// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Harvester Dashboard</h2>
      <ul>
        <li><Link to="/dashboard">Home</Link></li>
        <li><Link to="/add-harvest">Add Harvest</Link></li>
        <li><Link to="/my-batches">My Batches</Link></li>
        <li><Link to="/transfer">Transfer</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
