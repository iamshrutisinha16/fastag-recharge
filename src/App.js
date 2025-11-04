import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddVehicle from "./pages/AddVehicle";
import Recharge from "./pages/Recharge";
import Transactions from "./pages/Transactions";
import Navbar from "./components/Navbar";

const App = () => (
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/add-vehicle" element={<AddVehicle />} />
      <Route path="/recharge" element={<Recharge />} />
      <Route path="/transactions" element={<Transactions />} />
    </Routes>
  </BrowserRouter>
);

export default App;
