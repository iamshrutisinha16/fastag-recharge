import React from "react";

const AddVehicle = () => (
  <div className="card p-4 shadow">
    <h4 className="mb-3">Add Vehicle</h4>
    <form>
      <input type="text" className="form-control mb-3" placeholder="Vehicle Name" />
      <input type="text" className="form-control mb-3" placeholder="Vehicle Number" />
      <button className="btn btn-success">Add Vehicle</button>
    </form>
  </div>
);

export default AddVehicle;
