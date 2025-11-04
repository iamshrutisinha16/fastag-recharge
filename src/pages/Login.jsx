import React from "react";
import { Button, Card, Form, Container } from "react-bootstrap";
import { motion } from "framer-motion";

function Login() {
  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "85vh" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-100"
        style={{ maxWidth: "400px" }}
      >
        <Card className="shadow-lg p-4 border-0 rounded-4">
          <h3 className="text-center mb-4 fw-bold" style={{ color: "#00695c" }}>
            User Login
          </h3>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                className="py-2"
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                className="py-2"
              />
            </Form.Group>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="d-grid"
            >
              <Button
                variant="success"
                type="submit"
                className="fw-semibold py-2"
                style={{
                  backgroundColor: "#00695c",
                  border: "none",
                  borderRadius: "8px",
                }}
              >
                Login
              </Button>
            </motion.div>
          </Form>
        </Card>
      </motion.div>
    </Container>
  );
}

export default Login;
