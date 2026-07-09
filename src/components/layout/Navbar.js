import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button, Badge, Offcanvas } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import {
    FiHome, FiGrid, FiShoppingCart, FiUser, FiLogOut,
    FiSun, FiMoon, FiGlobe, FiHelpCircle,
    FiPackage, FiClipboard, FiSettings
} from 'react-icons/fi';
import { GiHamburger } from 'react-icons/gi';

function AppNavbar() {
    const navigate = useNavigate();
    const { getTotalItems } = useCart();
    const { theme, toggleTheme } = useTheme();
    const [showDrawer, setShowDrawer] = useState(false);

    const isLoggedIn = localStorage.getItem('authToken') !== null;
    const userName = localStorage.getItem('userName') || '';
    const userRoles = JSON.parse(localStorage.getItem('userRoles') || '[]');
    const isAdmin = userRoles.includes('ADMIN');

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userName');
        localStorage.removeItem('userRoles');
        navigate('/');
        window.location.reload();
    };

    return (
        <>
            <Navbar bg={theme === 'dark' ? 'dark' : 'white'} variant={theme === 'dark' ? 'dark' : 'light'} className="shadow-sm py-3" sticky="top">
                <Container>
                    <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 d-flex align-items-center gap-2" style={{ color: theme === 'dark' ? '#ff8c00' : '#ff6b00' }}>
                        <GiHamburger size={32} /> FoodOrder
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto align-items-lg-center gap-3">
                            <Nav.Link as={Link} to="/" className="fw-medium d-flex align-items-center gap-1">
                                <FiHome size={18} /> Home
                            </Nav.Link>
                            <Nav.Link as={Link} to="/menu" className="fw-medium d-flex align-items-center gap-1">
                                <FiGrid size={18} /> Menu
                            </Nav.Link>
                            <Nav.Link as={Link} to="/about" className="fw-medium d-flex align-items-center gap-1">
                                About
                            </Nav.Link>

                            <Nav.Link as={Link} to="/cart" className="fw-medium position-relative d-flex align-items-center gap-1">
                                <FiShoppingCart size={18} /> Cart
                                {getTotalItems() > 0 && (
                                    <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                                        {getTotalItems()}
                                    </Badge>
                                )}
                            </Nav.Link>

                            {isLoggedIn ? (
                                <>
                                    <Button
                                        variant="outline-secondary"
                                        size="sm"
                                        className="d-flex align-items-center gap-1 rounded-pill px-3"
                                        onClick={() => setShowDrawer(true)}
                                    >
                                        <FiUser size={16} /> {userName.split(' ')[0]}
                                    </Button>
                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        onClick={handleLogout}
                                        className="rounded-pill d-flex align-items-center gap-1"
                                    >
                                        <FiLogOut size={16} /> Logout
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

            {/* Offcanvas Drawer */}
            <Offcanvas show={showDrawer} onHide={() => setShowDrawer(false)} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>
                        <span className="fw-bold"><FiUser className="me-2" /> {userName}</span>
                        {isAdmin && (
                            <Badge bg="danger" className="ms-2">ADMIN</Badge>
                        )}
                    </Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <div className="d-flex flex-column gap-2">
                        <Button
                            as={Link}
                            to="/profile"
                            variant="outline-secondary"
                            className="d-flex align-items-center gap-3 py-2"
                            onClick={() => setShowDrawer(false)}
                        >
                            <FiUser size={20} /> My Profile
                        </Button>
                        <Button
                            as={Link}
                            to="/orders"
                            variant="outline-secondary"
                            className="d-flex align-items-center gap-3 py-2"
                            onClick={() => setShowDrawer(false)}
                        >
                            <FiPackage size={20} /> My Orders
                        </Button>
                        {isAdmin && (
                            <Button
                                as={Link}
                                to="/admin"
                                variant="outline-warning"
                                className="d-flex align-items-center gap-3 py-2"
                                onClick={() => setShowDrawer(false)}
                            >
                                <FiClipboard size={20} /> Admin Panel
                            </Button>
                        )}
                        <hr />
                        <div className="fw-bold text-muted mb-2">Settings</div>
                        <Button
                            variant="outline-secondary"
                            className="d-flex align-items-center gap-3 py-2"
                            onClick={() => { toggleTheme(); setShowDrawer(false); }}
                        >
                            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
                            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                        </Button>
                        <Button
                            as={Link}
                            to="/language"
                            variant="outline-secondary"
                            className="d-flex align-items-center gap-3 py-2"
                            onClick={() => setShowDrawer(false)}
                        >
                            <FiGlobe size={20} /> Language
                        </Button>
                        <Button
                            as={Link}
                            to="/support"
                            variant="outline-secondary"
                            className="d-flex align-items-center gap-3 py-2"
                            onClick={() => setShowDrawer(false)}
                        >
                            <FiHelpCircle size={20} /> Help & Support
                        </Button>
                        <hr />
                        <Button
                            variant="danger"
                            className="d-flex align-items-center gap-3 py-2"
                            onClick={() => {
                                handleLogout();
                                setShowDrawer(false);
                            }}
                        >
                            <FiLogOut size={20} /> Logout
                        </Button>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </>
    );
}

export default AppNavbar;