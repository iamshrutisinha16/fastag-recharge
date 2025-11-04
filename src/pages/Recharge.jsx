import React from "react";

const Recharge = () => (
  <div className="card p-4 shadow">
    <h4 className="mb-3">Recharge FASTag</h4>
    <form>
      <input type="text" className="form-control mb-3" placeholder="Vehicle Number" />
      <input type="number" className="form-control mb-3" placeholder="Amount (₹)" />
      <button className="btn btn-primary">Proceed to Pay</button>
    </form>
  </div>
);

export default Recharge;
