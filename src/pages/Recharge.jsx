import React from "react";
import { Form, Button, Container } from "react-bootstrap";
import { motion } from "framer-motion";

function Recharge() {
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
          Recharge FASTag
        </motion.h3>

        <motion.div
          className="mx-auto shadow-sm p-4 rounded"
          style={{ maxWidth: "600px", background: "white" }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Vehicle Number</Form.Label>
              <Form.Control type="text" placeholder="Enter Vehicle Number" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="number" placeholder="Enter Amount" />
            </Form.Group>

            <div className="d-grid">
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button variant="success" type="submit">
                  Proceed to Pay
                </Button>
              </motion.div>
            </div>
          </Form>
        </motion.div>
      </Container>
    </motion.div>
  );
}

export default Recharge;
