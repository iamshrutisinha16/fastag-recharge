import React from "react";
import { Table, Container } from "react-bootstrap";
import { motion } from "framer-motion";

function Transactions() {
  const transactions = [
    { id: 1, vehicle: "MH12AB1234", date: "2025-11-01", amount: 500 },
    { id: 2, vehicle: "DL8CAB4321", date: "2025-10-28", amount: 300 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Container className="p-4">
        <motion.h3
          className="fw-bold mb-4 text-center"
          style={{ color: "#00695c" }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Recharge Transactions
        </motion.h3>

        <motion.div
          className="shadow-sm p-3 rounded bg-white"
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <Table bordered hover responsive className="mb-0 align-middle text-center">
            <thead className="table-success">
              <tr>
                <th>#</th>
                <th>Vehicle Number</th>
                <th>Date</th>
                <th>Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <motion.tr
                  key={t.id}
                  whileHover={{ scale: 1.02, backgroundColor: "#e0f2f1" }}
                  transition={{ type: "spring", stiffness: 150, damping: 12 }}
                >
                  <td>{t.id}</td>
                  <td>{t.vehicle}</td>
                  <td>{t.date}</td>
                  <td className="fw-semibold text-success">{t.amount}</td>
                </motion.tr>
              ))}
            </tbody>
          </Table>
        </motion.div>
      </Container>
    </motion.div>
  );
}

export default Transactions;
