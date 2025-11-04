import React from "react";

const Transactions = () => {
  const transactions = [
    { id: 1, vehicle: "Honda City", amount: 200, date: "2025-11-02" },
    { id: 2, vehicle: "Swift Dzire", amount: 300, date: "2025-10-28" },
  ];

  return (
    <div className="card p-4 shadow">
      <h4 className="mb-3">Transaction History</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Vehicle</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.vehicle}</td>
              <td>₹{t.amount}</td>
              <td>{t.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;
