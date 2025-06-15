import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Techstack from "./Techstack";
import Toolstack from "./Toolstack";
import Tilt from "react-parallax-tilt";
import photo from "../../Assets/kkkrishnaphoto.jpg";
import "../../App.css";

function About() {
  return (
    <Container fluid className="home-about-description">
      <Particle />
      <Container>
        <Row className="d-flex justify-content-center align-items-center">
          <Col md={7}>
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Know Who <strong className="purple">I'M</strong>
            </h1>
            <p className="home-about-body">
              I’m <b className="purple"> Kanaka Krishna Keerti</b>, a passionate
              and results-driven
              <b className="purple">
                {" "}
                Full Stack Web & Mobile Application Developer
              </b>{" "}
              with <b className="purple">more than 2 years</b> of hands-on
              experience in building modern, scalable, and high-performance
              digital solutions.
              <br />
              <br />I specialize in developing responsive
              <b className="purple"> Web Applications</b> using
              <b className="purple">
                {" "}
                React.js, Next.js, TypeScript, Material UI, and Redux Toolkit,{" "}
              </b>
              and also build seamless <b class="purple">
                Mobile Applications
              </b>{" "}
              using <b className="purple">React Native.</b>
              <br />
              <br />
              On the backend side, I work with{" "}
              <b className="purple">Node.js, Express.js, and MongoDB,</b>{" "}
              enabling me to build robust APIs and scalable server-side
              architechures.
              <br />
              <br />I hold a
              <b className="purple"> Master’s degree in Mathematics</b> from
              Andhra University, which has strengthened my problem-solving
              skills and analytical thinking — qualities I apply daily in
              software development.
            </p>
          </Col>
          <Col md={5} className="myAvatar">
            <Tilt>
              <div className="circular-image-container">
                <img src={photo} className="circular-image" alt="avatar" />
              </div>
            </Tilt>
          </Col>
        </Row>
        <h1 className="project-heading">
          Professional <strong className="purple">Skillset </strong>
        </h1>
        <Techstack />
        <h1 className="project-heading">
          <strong className="purple">Tools</strong> I use
        </h1>
        <Toolstack />
      </Container>
    </Container>
  );
}

export default About;
