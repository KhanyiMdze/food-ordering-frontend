import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';

function AppNavbar() {
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem('authToken') !== null;
    const userName = localStorage.getItem('userName') || '';

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userName');
        localStorage.removeItem('userRoles');
        navigate('/');
        window.location.reload();
    };

    return (
        <Navbar bg="white" expand="lg" className="shadow-sm py-3">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-primary">
                    🍔 FoodOrder
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto gap-3">
                        <Nav.Link as={Link} to="/" className="fw-medium">Home</Nav.Link>
                        <Nav.Link as={Link} to="/menu" className="fw-medium">Menu</Nav.Link>
                        <Nav.Link as={Link} to="/about" className="fw-medium">About Us</Nav.Link>
                        <Nav.Link as={Link} to="/contact" className="fw-medium">Contact Us</Nav.Link>
                        <Nav.Link as={Link} to="/cart" className="fw-medium position-relative">
                            Cart 🛒
                            <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                                3
                            </Badge>
                        </Nav.Link>

                        {isLoggedIn ? (
                            <>
                                <Nav.Link as={Link} to="/profile" className="fw-medium">
                                    👤 {userName}
                                </Nav.Link>
                                <Button
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={handleLogout}
                                    className="rounded-pill"
                                >
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login" className="fw-medium">Sign In</Nav.Link>
                                <Button
                                    as={Link}
                                    to="/register"
                                    variant="primary"
                                    size="sm"
                                    className="rounded-pill px-4"
                                >
                                    Sign Up
                                </Button>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default AppNavbar;