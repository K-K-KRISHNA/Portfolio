import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Type from "./Type";

const MyHome = () => {
  return (
    <Container className="home-content m-0">
      <Row>
        <Col md={7} className="home-header">
          <h1 style={{ paddingBottom: 15 }} className="heading">
            Hi There!{" "}
            <span className="wave" role="img" aria-labelledby="wave">
              👋🏻
            </span>
          </h1>
          <h1 className="heading-name">
            I'M{" "}
            <strong className="main-name" style={{ fontSize: "35px" }}>
              Kanaka Krishna Keerti
            </strong>
          </h1>
          <div style={{ padding: 50, textAlign: "left" }}>
            <Type />
          </div>
        </Col>
        <Col md={5} style={{ paddingBottom: 20 }}>
          <img
            src={homeLogo}
            alt="home pic"
            className="img-fluid"
            style={{ maxHeight: "340px" }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default MyHome;
