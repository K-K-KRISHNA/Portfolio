import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import {
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaDownload,
} from "react-icons/fa";

const GetInTouch = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    try {
      setIsDownloading(true);
      const link = document.createElement("a");
      link.href = process.env.PUBLIC_URL + "/resume.pdf";
      link.download = "resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsDownloading(false);
    } catch (error) {
      console.error("Download failed:", error);
      setIsDownloading(false);
      alert("Download failed. Please try again later.");
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted! You will be notified.");
  };

  return (
    <Container style={{ padding: "20px", paddingTop: "100px" }}>
      <h2 className="purple">Get In Touch</h2>
      <Row>
        <Col md={6}>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="name" className="mb-3">
              <Form.Label
                style={{ color: "white", textAlign: "left", display: "block" }}
              >
                Name :
              </Form.Label>
              <Form.Control
                placeholder="Your Good Name Please.."
                type="text"
                name="name"
                required
              />
            </Form.Group>
            <Form.Group controlId="email" className="mb-3">
              <Form.Label
                style={{ color: "white", textAlign: "left", display: "block" }}
              >
                Email :
              </Form.Label>
              <Form.Control
                placeholder="Your Email"
                type="email"
                name="email"
                required
              />
            </Form.Group>
            <Form.Group controlId="message" className="mb-3">
              <Form.Label
                style={{ color: "white", textAlign: "left", display: "block" }}
              >
                Message :
              </Form.Label>
              <Form.Control
                placeholder="Your Message.."
                as="textarea"
                name="message"
                rows={4}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form>
        </Col>
        <Col md={5} style={{ marginTop: "20px" }}>
          <div className="d-flex flex-column align-items-center justify-content-center">
            <p style={{ color: "white" }}>
              Feel free to reach out to me via email or connect with me on
              social media.
            </p>
            <div style={{ textAlign: "left", alignSelf: "center" }}>
              <p style={{ color: "white" }}>
                <FaEnvelope /> Email:{" "}
                <a href="mailto:kanakakrishnakeerthi@gmail.com">
                  kanakakrishnakeerthi@gmail.com
                </a>
              </p>
              <p style={{ color: "white" }}>
                <FaWhatsapp /> WhatsApp:{" "}
                <a
                  href="https://wa.me/+917731024709"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +91 77310 24709
                </a>
              </p>
              <p style={{ color: "white" }}>
                <FaLinkedin /> LinkedIn:{" "}
                <a
                  href="https://www.linkedin.com/in/krishna-k-k/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/krishna-k-k
                </a>
              </p>
              <p style={{ color: "white" }}>
                <FaGithub /> GitHub:{" "}
                <a
                  href="https://github.com/K-K-KRISHNA"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/K-K-KRISHNA
                </a>
              </p>
            </div>
          </div>
          <div>
            <h2 className="purple" style={{ fontSize: "1.2rem" }}>
              Download My Resume
            </h2>
            <p style={{ color: "white" }}>
              Click the button below to download my resume.
            </p>
            <button onClick={handleDownload} className="btn btn-success">
              <FaDownload style={{ marginRight: "10px" }} />
              {isDownloading ? "Downloading..." : "Download My Resume"}
            </button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default GetInTouch;
