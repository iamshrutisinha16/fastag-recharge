import React from "react";
import VehicleCard from "../components/VehicleCard";

const Dashboard = () => {
  const vehicles = [
    { name: "Honda City", number: "MH12AB1234", balance: 450 },
    { name: "Swift Dzire", number: "DL09CD9876", balance: 320 },
  ];

  return (
    <div>
      <h3 className="fw-bold mb-3">Welcome to FASTag Dashboard</h3>
      <div className="row">
        {vehicles.map((v, i) => (
          <div className="col-md-6 col-lg-4" key={i}>
            <VehicleCard vehicle={v} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
