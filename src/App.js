import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddVehicle from "./pages/AddVehicle";
import Recharge from "./pages/Recharge";
import Transactions from "./pages/Transactions";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3 col-lg-2 p-0">
            <Sidebar />
          </div>
          <div className="col-md-9 col-lg-10 mt-3">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/add-vehicle" element={<AddVehicle />} />
              <Route path="/recharge" element={<Recharge />} />
              <Route path="/transactions" element={<Transactions />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
