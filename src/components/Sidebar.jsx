import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ListGroup } from "react-bootstrap";
import { motion } from "framer-motion"; // 👈 animation ke liye

function Sidebar() {
  const location = useLocation();

  const links = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/add-vehicle", label: "Add Vehicle" },
    { path: "/recharge", label: "Recharge" },
    { path: "/transactions", label: "Transactions" },
  ];

  return (
    <motion.div
      className="vh-100 shadow-sm"
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      style={{
        backgroundColor: "#f8f9fa",
        borderRight: "3px solid #00695c",
      }}
    >
      <h5
        className="text-center py-3 text-white mb-0"
        style={{
          backgroundColor: "#00695c",
          letterSpacing: "1px",
          fontWeight: "600",
        }}
      >
        Menu
      </h5>

      <ListGroup variant="flush" className="mt-2">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <motion.div
              key={link.path}
              whileHover={{ scale: 1.04, x: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <ListGroup.Item
                as={Link}
                to={link.path}
                className={`fw-semibold py-3 border-0`}
                style={{
                  color: isActive ? "#00695c" : "#333",
                  backgroundColor: isActive ? "#e0f2f1" : "transparent",
                  borderLeft: isActive ? "5px solid #00695c" : "5px solid transparent",
                  transition: "all 0.3s ease",
                }}
              >
                {link.label}
              </ListGroup.Item>
            </motion.div>
          );
        })}
      </ListGroup>
    </motion.div>
  );
}

export default Sidebar;
