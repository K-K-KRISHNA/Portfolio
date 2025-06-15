import React from "react";
import Card from "react-bootstrap/Card";
import "../../App.css";
import { FaExternalLinkAlt } from "react-icons/fa";

function ExperienceCard(props) {
  return (
    <Card className="project-card-view pt-4 pb-4">
      <Card.Body className="d-flex flex-column align-items-center justify-content-between">
        <h1 class="card-title-two">{props.title1}</h1>
        <div className="d-flex">
          <h2 class="card-title-two">{props.title2}</h2>
          <a href={props.demoLink} target="_blank" rel="noopener noreferrer">
            <FaExternalLinkAlt
              style={{ marginLeft: "10px" }}
              className="purple"
            />
          </a>
        </div>
        <h2 class="card-title-three">{props.title3}</h2>
        <h2 class="project-description-two">{props.description}</h2>
      </Card.Body>
    </Card>
  );
}
export default ExperienceCard;
