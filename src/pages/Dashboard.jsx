import React from "react";
import { Container } from "react-bootstrap";
import VehicleCard from "../components/VehicleCard";
import { motion } from "framer-motion";

function Dashboard() {
  const vehicles = [
    { id: 1, number: "MH12AB1234", owner: "Ravi Kumar", tagId: "FTG001", balance: 550 },
    { id: 2, number: "DL8CAB4321", owner: "Neha Singh", tagId: "FTG002", balance: 180 },
    { id: 3, number: "UP14XY9876", owner: "Aman Sharma", tagId: "FTG003", balance: 340 },
  ];

  const handleRecharge = (vehicle) => {
    alert(`Recharge for ${vehicle.number}`);
  };

  return (
    <Container className="p-4">
      <motion.h3
        className="fw-bold mb-4"
        style={{ color: "#00695c" }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Your Vehicles
      </motion.h3>

      {vehicles.map((v, index) => (
        <motion.div
          key={v.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2, duration: 0.5 }}
        >
          <VehicleCard vehicle={v} onRecharge={handleRecharge} />
        </motion.div>
      ))}
    </Container>
  );
}

export default Dashboard;
