import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaWallet } from "react-icons/fa";
import { motion } from "framer-motion";

function AppNavbar() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      <Navbar
        expand="lg"
        variant="dark"
        style={{
          backgroundColor: "#00695c",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        }}
      >
        <Container>
          {/* 🔹 FASTag-style logo */}
          <motion.div whileHover={{ scale: 1.05 }}>
            <Navbar.Brand
              as={Link}
              to="/"
              className="fw-bold text-uppercase d-flex align-items-center"
              style={{ letterSpacing: "1px" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="#ff6f00"
                className="me-2"
              >
                <path d="M3 7h18v2H3zM3 11h15v2H3zM3 15h12v2H3z" />
              </svg>
              FASTag Recharge
            </Navbar.Brand>
          </motion.div>

          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav className="ms-auto align-items-center">
              <motion.div whileHover={{ scale: 1.1 }}>
                <Nav.Link
                  as={Link}
                  to="/"
                  style={{ color: "white", marginRight: "15px" }}
                >
                  Home
                </Nav.Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.1 }}>
                <Nav.Link
                  onClick={() => navigate("/login")}
                  style={{ color: "white", marginRight: "15px" }}
                >
                  Login
                </Nav.Link>
              </motion.div>

              <motion.div
                whileHover={{
                  scale: 1.15,
                  rotate: 5,
                }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Nav.Link
                  onClick={() => navigate("/login")}
                  style={{
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "500",
                  }}
                >
                  <FaWallet className="me-2" />
                  Wallet
                </Nav.Link>
              </motion.div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.div>
  );
}

export default AppNavbar;
