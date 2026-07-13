import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Nav, Navbar, Offcanvas } from 'react-bootstrap';
import { Zap } from 'lucide-react';

export default function NavbarPublic() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className="app-navbar py-3"
      style={{ boxShadow: scrolled ? '0 4px 20px rgba(15,23,42,0.06)' : 'none' }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-bold font-display">
          <span className="brand-mark"><Zap size={18} /></span>
          LoanIQ
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav" className="justify-content-end">
          <Nav className="align-items-lg-center gap-1">
            <Nav.Link as={Link} to="/" className="nav-link-custom">Home</Nav.Link>
            <Nav.Link href="/#features" className="nav-link-custom">Features</Nav.Link>
            <Nav.Link href="/#how-it-works" className="nav-link-custom">How it Works</Nav.Link>
            <Nav.Link href="/#faq" className="nav-link-custom">FAQ</Nav.Link>
            <Nav.Link as={Link} to="/login" className="nav-link-custom">Log In</Nav.Link>
            <button className="btn btn-gradient btn-sm ms-lg-2 mt-2 mt-lg-0" onClick={() => navigate('/register')}>
              Check Eligibility
            </button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
