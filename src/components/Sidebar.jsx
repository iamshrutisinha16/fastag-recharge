import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => (
  <div className="bg-light vh-100 p-3 border-end">
    <h5 className="text-primary fw-bold mb-3">Dashboard</h5>
    <ul className="nav flex-column">
      <li className="nav-item"><Link className="nav-link" to="/">🏠 Overview</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/add-vehicle">🚗 Add Vehicle</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/recharge">💳 Recharge</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/transactions">📜 Transactions</Link></li>
    </ul>
  </div>
);

export default Sidebar;
