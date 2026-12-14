import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
          Employee System
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-3">
            <Button as={Link} to="/" variant="primary" className="px-3">
              Home Directory
            </Button>

            <Button
              as={Link}
              to="/employee/create"
              variant="success"
              className="px-3"
            >
              + Create Employee
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
