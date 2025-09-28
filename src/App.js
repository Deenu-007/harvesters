// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddHarvest from "./pages/AddHarvest";
import MyBatches from "./pages/MyBatches";
import Transfer from "./pages/Transfer";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-harvest" element={<AddHarvest />} />
        <Route path="/my-batches" element={<MyBatches />} />
        <Route path="/transfer" element={<Transfer />} />
      </Routes>
    </Router>
  );
}
export default App;
