import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { useLocation } from "react-router-dom";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  const location = useLocation();
  console.log(location, "sfvsffvsv");
  const [footerStyle, setFooterStyle] = useState({});

  useEffect(() => {
    console.log(location.pathname);
    if (
      location.pathname === "/resume" ||
      location.pathname === "/experience"
    ) {
      setFooterStyle({
        position: "fixed",
        bottom: 0,
        width: "100%",
      });
    } else {
      setFooterStyle({
        position: "relative",
        bottom: 0,
        width: "100%",
      });
    }
  }, [location]);

  return (
    <footer
      style={{
        backgroundColor: "#121212",
        color: "#ffffff",
        padding: "20px 0",
        zIndex: 999,
        ...footerStyle,
      }}
    >
      <Container fluid>
        <Row>
          <Col md="4" className="footer-copywright"></Col>
          <Col md="4" className="footer-copywright text-center">
            <p style={{ color: "#b0b0b0", marginBottom: "0" }}>
              © 2025 Kanaka Krishna Keerti — Web & Mobile Developer | MERN |
              React JS, React Native, Next.js |
              <b style={{ color: "#c770f0" }}>
                {" "}
                Open to freelance and full-time opportunities.
              </b>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
