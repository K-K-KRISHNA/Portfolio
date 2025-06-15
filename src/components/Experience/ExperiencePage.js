import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ExperienceCard from "./ExperienceCard";
import Particle from "../Particle";

function ExperiencePage() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Professional <strong className="purple">Experience</strong>
        </h1>
        <p style={{ color: "white" }}>
          Organizations and roles where I’ve delivered real-world solutions and
          grown as a developer.
        </p>
        <Row
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: "10px",
          }}
        >
          <Col xs={11.5} md={6} lg={5} className="project-card">
            <ExperienceCard
              title1="Software Developer"
              title2="ContentErra Software Pvt.Ltd"
              title3="January 2025 – Current"
              demoLink={"https://contenterra.com/"}
              description="Developed and maintained web applications using Next.js, focusing on performance, SEO, and scalability.
Built modular, reusable components and integrated RESTful & third-party APIs to streamline development.
Collaborated closely with UI/UX teams to deliver responsive, accessible, and cross-browser compatible interfaces.
Optimized server-side rendering (SSR) and client-side performance for faster load times and better user experience."
            />
          </Col>
          <Col xs={11.5} md={6} lg={5} className="project-card">
            <ExperienceCard
              title1="Junior Software Engineer"
              title2="Extended Web App Tech LLP"
              title3="April 2023 – January 2025"
              demoLink={"https://www.extwebtech.com/"}
              description="Developed web and mobile apps with React JS and React Native, ensuring smooth cross-platform performance.
Built reusable components, integrated APIs, and optimized UI/UX for seamless user experience.
Resolved technical issues, improved performance, and ensured responsive design with cross-browser compatibility."
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default ExperiencePage;
