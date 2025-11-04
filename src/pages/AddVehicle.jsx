import React from "react";
import { Form, Button, Container } from "react-bootstrap";
import { motion } from "framer-motion";

function AddVehicle() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Container className="p-4">
        <motion.h3
          className="fw-bold mb-4 text-center"
          style={{ color: "#00695c" }}
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Add New Vehicle
        </motion.h3>

        <motion.div
          className="shadow-sm p-4 rounded bg-white mx-auto"
          style={{ maxWidth: "600px" }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
        >
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Vehicle Number</Form.Label>
              <Form.Control type="text" placeholder="Enter Vehicle Number" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Owner Name</Form.Label>
              <Form.Control type="text" placeholder="Enter Owner Name" />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">FASTag ID</Form.Label>
              <Form.Control type="text" placeholder="Enter FASTag ID" />
            </Form.Group>

            <motion.div whileTap={{ scale: 0.97 }}>
              <Button variant="success" type="submit" className="w-100 fw-semibold">
                Add Vehicle
              </Button>
            </motion.div>
          </Form>
        </motion.div>
      </Container>
    </motion.div>
  );
}

export default AddVehicle;
