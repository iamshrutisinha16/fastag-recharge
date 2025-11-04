import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaCheckCircle, FaBolt } from "react-icons/fa";

function Home() {
  return (
    <div
      style={{
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
        display: "flex",
        alignItems: "flex-start", // move content toward top
        paddingTop: "70px", // space from top
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* LEFT SIDE */}
          <Col md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="fw-bold mb-4">
                FASTag Recharge <br />
                Online at{" "}
                <span style={{ color: "#00796b" }} className="fw-bold">
                  Logiclead
                </span>
              </h1>

              <ul className="list-unstyled fs-5">
                <li className="mb-2">
                  <FaCheckCircle className="text-success me-2" />
                  Multiple Payment Option
                </li>
                <li className="mb-2">
                  <FaCheckCircle className="text-success me-2" />
                  Multiple Discounts & Offers for FASTag
                </li>
                <li className="mb-2">
                  <FaCheckCircle className="text-success me-2" />
                  24×7 Customer Support
                </li>
              </ul>
            </motion.div>
          </Col>

          {/* RIGHT SIDE */}
          <Col md={6}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card
                className="shadow border-0"
                style={{
                  borderRadius: "15px",
                  maxWidth: "400px",
                  margin: "0 auto",
                }}
              >
                <Card.Header
                  className="text-white fw-semibold d-flex justify-content-between align-items-center"
                  style={{
                    backgroundColor: "#00796b",
                    borderTopLeftRadius: "15px",
                    borderTopRightRadius: "15px",
                  }}
                >
                  FASTag Recharge
                </Card.Header>
                <Card.Body>
                  <Form>
                    <Form.Control
                      type="text"
                      placeholder="Enter vehicle number"
                      className="mb-3 py-2"
                    />
                    <Button
                      variant="success"
                      type="submit"
                      className="w-100 fw-semibold py-2"
                      style={{
                        backgroundColor: "#009688",
                        border: "none",
                        borderRadius: "8px",
                      }}
                    >
                      Proceed
                    </Button>
                  </Form>
                  <div className="text-center mt-3 text-muted small">
                    <FaBolt className="text-warning me-1" />
                    Get the best deals on FASTag Recharge
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
