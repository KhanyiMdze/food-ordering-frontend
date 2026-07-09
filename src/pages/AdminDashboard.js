import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        categories: 0,
        menuItems: 0,
        users: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [sessionExpired, setSessionExpired] = useState(false);

    useEffect(() => {
        // Check if user is logged in and has ADMIN role
        const token = localStorage.getItem('authToken');
        const userRoles = JSON.parse(localStorage.getItem('userRoles') || '[]');

        if (!token) {
            navigate('/login');
            return;
        }

        if (!userRoles.includes('ADMIN')) {
            navigate('/');
            return;
        }

        const fetchStats = async () => {
            try {
                const [categoriesRes, menuRes, usersRes] = await Promise.all([
                    api.get('/api/categories'),
                    api.get('/api/menu?page=0&size=1'),
                    api.get('/api/admin/users')
                ]);

                const categories = categoriesRes.data?.data || [];
                const menuItems = menuRes.data?.data?.totalElements || 0;
                const users = usersRes.data?.data || [];

                setStats({
                    categories: categories.length,
                    menuItems: menuItems,
                    users: users.length
                });
                setLoading(false);
            } catch (err) {
                console.error('Error fetching stats:', err);
                const status = err.response?.status;
                const message = err.response?.data?.message || err.message;

                if (status === 401) {
                    // Token expired or invalid – show session expired message
                    setSessionExpired(true);
                    setError('Your session has expired. Please login again.');
                } else if (status === 403) {
                    setError('You do not have permission to access this page.');
                } else if (status === 404) {
                    setError('One of the required endpoints was not found. Please contact support.');
                } else {
                    setError(`Failed to load dashboard: ${message}`);
                }
                setLoading(false);
            }
        };

        fetchStats();
    }, [navigate]);

    // Handle session expired – clear storage and redirect to login
    const handleSessionExpired = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userName');
        localStorage.removeItem('userRoles');
        navigate('/login');
    };

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Loading dashboard...</p>
            </Container>
        );
    }

    if (sessionExpired) {
        return (
            <Container className="py-5 text-center">
                <Alert variant="danger" className="mb-4">
                    <h4>⏰ Session Expired</h4>
                    <p>{error}</p>
                    <Button variant="primary" onClick={handleSessionExpired} className="rounded-pill px-4">
                        Go to Login
                    </Button>
                </Alert>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5 text-center">
                <Alert variant="warning">
                    <p>{error}</p>
                    <Button variant="outline-primary" onClick={() => window.location.reload()} className="rounded-pill px-4">
                        Retry
                    </Button>
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h1 className="fw-bold mb-4">Admin Dashboard</h1>
            <p className="text-muted mb-4">Manage your restaurant's categories, menu items, and users</p>

            <Row className="g-4 mb-5">
                <Col md={4}>
                    <Card className="text-center border-0 shadow-sm admin-card">
                        <Card.Body className="py-4">
                            <div className="display-4 text-primary">📁</div>
                            <h2 className="fw-bold">{stats.categories}</h2>
                            <p className="text-muted">Categories</p>
                            <Button as={Link} to="/admin/categories" variant="outline-primary" size="sm">
                                Manage Categories
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="text-center border-0 shadow-sm admin-card">
                        <Card.Body className="py-4">
                            <div className="display-4 text-success">🍔</div>
                            <h2 className="fw-bold">{stats.menuItems}</h2>
                            <p className="text-muted">Menu Items</p>
                            <Button as={Link} to="/admin/menu" variant="outline-success" size="sm">
                                Manage Menu
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="text-center border-0 shadow-sm admin-card">
                        <Card.Body className="py-4">
                            <div className="display-4 text-warning">👥</div>
                            <h2 className="fw-bold">{stats.users}</h2>
                            <p className="text-muted">Registered Users</p>
                            <Button as={Link} to="/admin/users" variant="outline-warning" size="sm">
                                Manage Users
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <h3 className="fw-bold mb-3">Quick Actions</h3>
            <Row className="g-3">
                <Col md={3}>
                    <Button as={Link} to="/admin/categories/add" variant="primary" className="w-100 py-3">
                        ➕ Add Category
                    </Button>
                </Col>
                <Col md={3}>
                    <Button as={Link} to="/admin/menu/add" variant="success" className="w-100 py-3">
                        ➕ Add Menu Item
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}

export default AdminDashboard;