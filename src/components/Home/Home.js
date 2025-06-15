import React from "react";
import { Container } from "react-bootstrap";
import Particle from "../Particle";
import About from "../About/About";
import Projects from "../Projects/Projects";
import ExperiencePage from "../Experience/ExperiencePage";
import GetInTouch from "../ContactMe/GetInTouch";
import MyHome from "./MyHome";

function Home() {
  return (
    <>
      <section id="home">
        <Container className="home-section p-0" id="home">
          <Particle />
          <MyHome />
        </Container>
      </section>
      <section id="about">
        <About />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <section id="experience">
        <ExperiencePage />
      </section>
      <section id="getintouch">
        <GetInTouch />
      </section>
    </>
  );
}

export default Home;
