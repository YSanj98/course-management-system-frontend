import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { FaGraduationCap, FaHome, FaBook, FaUsers, FaClipboardList } from 'react-icons/fa';

const Header = () => {
  return (
    <Navbar 
      bg="primary" 
      variant="dark" 
      expand="lg" 
      className="shadow-lg border-bottom border-3"
      style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '70px',
        borderBottomColor: '#e8f4fd'
      }}
    >
      <Container fluid className="px-4">
        <Navbar.Brand 
          href="/" 
          className="d-flex align-items-center fw-bold fs-3"
          style={{ 
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          <FaGraduationCap 
            className="me-3" 
            size={32} 
            style={{ 
              color: '#e8f4fd',
              filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
            }} 
          />
          <span style={{ color: '#ffffff' }}>University CMS</span>
        </Navbar.Brand>
        
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          className="border-0"
          style={{ 
            backgroundColor: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}
        />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              href="/" 
              className="mx-2 px-3 py-2 rounded-pill fw-semibold"
              style={{ 
                transition: 'all 0.3s ease',
                color: '#ffffff',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.target.style.borderColor = '#e8f4fd';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.borderColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaHome className="me-2" />
              Dashboard
            </Nav.Link>
            
            <Nav.Link 
              href="/courses" 
              className="mx-2 px-3 py-2 rounded-pill fw-semibold"
              style={{ 
                transition: 'all 0.3s ease',
                color: '#ffffff',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.target.style.borderColor = '#e8f4fd';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.borderColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaBook className="me-2" />
              Courses
            </Nav.Link>
            
            <Nav.Link 
              href="/students" 
              className="mx-2 px-3 py-2 rounded-pill fw-semibold"
              style={{ 
                transition: 'all 0.3s ease',
                color: '#ffffff',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.target.style.borderColor = '#e8f4fd';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.borderColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaUsers className="me-2" />
              Students
            </Nav.Link>
            
            <Nav.Link 
              href="/registrations" 
              className="mx-2 px-3 py-2 rounded-pill fw-semibold"
              style={{ 
                transition: 'all 0.3s ease',
                color: '#ffffff',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.target.style.borderColor = '#e8f4fd';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.borderColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaClipboardList className="me-2" />
              Registrations
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;