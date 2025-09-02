import React from "react";
import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer
      className="bg-primary text-white mt-auto"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Container>
        <div className="row py-3">
          <div className="col-12 text-center">
            <p className="mb-0">
              &copy; 2025 University Course Management System. All rights
              reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
