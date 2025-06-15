import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import hoardingDashoboard from "../../Assets/Projects/hoardingDashoboard.png";
import AssetManagementDashBoard from "../../Assets/Projects/AssetManagementDashboard.png";
import DigitalSignage from "../../Assets/Projects/DigitalSignage.png";
import shytter from "../../Assets/Projects/shytter.png";
import kaiInsure from "../../Assets/Projects/kaiInsure.png";

function Projects() {
  return (
    <Container fluid className="project-section p-0 pt-1 m-0">
      <Particle />
      <Container
        className="project-section p-0 pt-5"
        style={{
          margin: "0 !important",
          padding: "0 !important",
          width: "100%",
        }}
      >
        <h1 className="project-heading mb-3 mt-3">
          <strong className="purple">Featured Projects</strong>
        </h1>
        <p style={{ color: "white" }}>
          A showcase of real-world applications I’ve designed, developed, and
          delivered across various technologies.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col xs={11.5} md={6} lg={4} className="project-card">
            <ProjectCard
              imgPath={AssetManagementDashBoard}
              isBlog={false}
              title="Asset Management System"
              description={
                "Developed a Management System with role-based access for Admins, IT, Managers, and General users. Enabled real-time asset request, allocation, renewal, and return tracking with automated notifications, reducing manual effort and improving process efficiency."
              }
            />
          </Col>
          <Col xs={11.5} md={6} lg={4} className="project-card">
            <ProjectCard
              imgPath={hoardingDashoboard}
              isBlog={false}
              title="My Hoardings"
              description={
                "Developed a multi-role Hoardings Management System where Owners register ad spaces and Users can search, filter, and book them. Implemented Admin, Sales, Owner, and User roles with customized features, seamless booking & payment workflows, and optimized backend for scalability and high data volume"
              }
            />
          </Col>

          <Col xs={11.5} md={6} lg={4} className="project-card">
            <ProjectCard
              imgPath={DigitalSignage}
              isBlog={false}
              title="D-Ad'z Digital Signage"
              description={
                "Contributed to a cloud and USB-based Digital Signage platform enabling businesses to manage dynamic displays. Implemented features for monitor booking, audience-based targeting, and admin-controlled video scheduling. Optimized backend for real-time content updates, ensuring smooth playback and high engagement."
              }
            />
          </Col>
          <Col xs={11.5} md={6} lg={4} className="project-card">
            <ProjectCard
              imgPath={shytter}
              isBlog={false}
              title="Shytter – Restroom Finder App"
              description="Developed a mobile app for locating nearby restrooms, rating, reviewing, and reporting issues. Integrated in-app purchases for location claims with document submission, and added gamification features like avatar unlocks for increased engagement. Optimized real-time location tracking and search for accurate restroom data."
            />
          </Col>
          <Col xs={11.5} md={6} lg={4} className="project-card">
            <ProjectCard
              imgPath={kaiInsure}
              isBlog={false}
              title="KAI Insure"
              description="Currently contributing to the development of an international insurance platform with multi-level admin and role-based access. Super Admins can create custom roles for issuing policies, while end users securely view only their policy details. The platform supports product creation, insurance program configuration, premium management, claims processing, renewals, endorsements (policy corrections), and automated policy document generation."
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
