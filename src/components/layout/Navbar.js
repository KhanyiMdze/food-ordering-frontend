import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';

function AppNavbar() {
    const navigate = useNavigate();
    const { getTotalItems } = useCart();

    const isLoggedIn = localStorage.getItem('authToken') !== null;
    const userName = localStorage.getItem('userName') || '';
    const userRoles = JSON.parse(localStorage.getItem('userRoles') || '[]');
    const isAdmin = userRoles.includes('ADMIN');

    const handleLogout = () => {
        // Remove all auth-related items from localStorage
        localStorage.removeItem('authToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userName');
        localStorage.removeItem('userRoles');
        navigate('/');
        window.location.reload();
    };

    return (
        <Navbar bg="white" expand="lg" className="shadow-sm py-3" sticky="top">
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

                        {/* Cart with dynamic count */}
                        <Nav.Link as={Link} to="/cart" className="fw-medium position-relative">
                            Cart 🛒
                            {getTotalItems() > 0 && (
                                <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                                    {getTotalItems()}
                                </Badge>
                            )}
                        </Nav.Link>

                        {/* ✅ Orders Link – visible to logged-in users */}
                        {isLoggedIn && (
                            <Nav.Link as={Link} to="/orders" className="fw-medium">
                                📦 Orders
                            </Nav.Link>
                        )}

                        {/* Admin Dashboard Link (only visible to ADMIN users) */}
                        {isLoggedIn && isAdmin && (
                            <Nav.Link as={Link} to="/admin" className="fw-medium text-warning">
                                ⚙️ Admin
                            </Nav.Link>
                        )}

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