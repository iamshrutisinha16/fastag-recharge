import React from "react";

const VehicleCard = ({ vehicle }) => (
  <div className="card shadow-sm mb-3">
    <div className="card-body">
      <h5 className="card-title">{vehicle.name}</h5>
      <p className="card-text">Number: {vehicle.number}</p>
      <p className="card-text">Balance: ₹{vehicle.balance}</p>
    </div>
  </div>
);

export default VehicleCard;
