import React, { useEffect, useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import {
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
} from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";
import "../App.css";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const [currentSection, setCurrentSection] = useState("home");

  function scrollHandler() {
    if (window.scrollY >= 20) {
      updateNavbar(true);
    } else {
      updateNavbar(false);
    }
  }

  window.addEventListener("scroll", scrollHandler);
  function sectionScrollHandler() {
    const sections = ["home", "about", "projects", "experience", "getintouch"];
    let current = "home";
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop - 80; // adjust based on navbar height
        if (window.scrollY >= offsetTop) {
          current = section;
        }
      }
    });
    setCurrentSection(current);
  }

  useEffect(() => {
    window.addEventListener("scroll", scrollHandler);
    window.addEventListener("scroll", sectionScrollHandler);

    return () => {
      window.removeEventListener("scroll", scrollHandler);
      window.removeEventListener("scroll", sectionScrollHandler);
    };
  }, []);

  const navLinkStyle = {
    fontSize: "0.9rem",
    padding: "0.5rem 0.7rem",
    color: currentSection === "home" ? "red" : "#000",
  };

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container>
        <Navbar.Brand href="/" className="d-flex">
          {/* You can add your logo or brand name here */}
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" defaultActiveKey="#home">
            <Nav.Item>
              <Nav.Link
                href="#home"
                onClick={() => updateExpanded(false)}
                style={navLinkStyle}
              >
                <AiOutlineHome
                  className={currentSection === "home" ? "active" : ""}
                  style={{ marginBottom: "2px" }}
                />{" "}
                <span className={currentSection === "home" ? "active" : ""}>
                  Home
                </span>
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                href="#about"
                onClick={() => updateExpanded(false)}
                style={navLinkStyle}
              >
                <AiOutlineUser
                  className={currentSection === "about" ? "active" : ""}
                  style={{ marginBottom: "2px" }}
                />{" "}
                <span className={currentSection === "about" ? "active" : ""}>
                  About
                </span>
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                href="#projects"
                onClick={() => updateExpanded(false)}
                style={navLinkStyle}
              >
                <AiOutlineFundProjectionScreen
                  className={currentSection === "projects" ? "active" : ""}
                  style={{ marginBottom: "2px" }}
                />{" "}
                <span className={currentSection === "projects" ? "active" : ""}>
                  Projects
                </span>
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                href="#experience"
                onClick={() => updateExpanded(false)}
                style={navLinkStyle}
              >
                <CgFileDocument
                  className={currentSection === "experience" ? "active" : ""}
                  style={{ marginBottom: "2px" }}
                />{" "}
                <span
                  className={currentSection === "experience" ? "active" : ""}
                >
                  Experience
                </span>
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                href="#getintouch"
                onClick={() => updateExpanded(false)}
                style={navLinkStyle}
              >
                <AiOutlineFundProjectionScreen
                  className={currentSection === "getintouch" ? "active" : ""}
                  style={{ marginBottom: "2px" }}
                />{" "}
                <span
                  className={currentSection === "getintouch" ? "active" : ""}
                >
                  Get In Touch
                </span>
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
