import React from "react";
import { Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";

function VehicleCard({ vehicle, onRecharge }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.2)",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 12 }}
      className="mb-3"
    >
      <Card className="border-0 shadow-sm">
        <Card.Body>
          <Card.Title className="fw-bold" style={{ color: "#00695c" }}>
            {vehicle.number}
          </Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            Owner: {vehicle.owner}
          </Card.Subtitle>
          <Card.Text>
            <strong>Tag ID:</strong> {vehicle.tagId} <br />
            <strong>Balance:</strong> ₹{vehicle.balance}
          </Card.Text>
          <Button variant="success" onClick={() => onRecharge(vehicle)}>
            Recharge
          </Button>
        </Card.Body>
      </Card>
    </motion.div>
  );
}

export default VehicleCard;
