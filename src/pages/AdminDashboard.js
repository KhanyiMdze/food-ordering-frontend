import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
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

        // Fetch all stats
        const fetchStats = async () => {
            try {
                const [categoriesRes, menuRes, usersRes] = await Promise.all([
                    api.get('/api/categories'),
                    api.get('/api/menu?page=0&size=1'),
                    api.get('/api/admin/users')
                ]);

                setStats({
                    categories: categoriesRes.data.data?.length || 0,
                    menuItems: menuRes.data.data?.totalElements || 0,
                    users: usersRes.data.data?.length || 0
                });
                setLoading(false);
            } catch (err) {
                console.error('Error fetching stats:', err);
                setError('Failed to load dashboard statistics. Please try again.');
                setLoading(false);
            }
        };

        fetchStats();
    }, [navigate]);

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Loading dashboard...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5 text-center">
                <p className="text-danger">{error}</p>
                <Button variant="primary" onClick={() => window.location.reload()}>
                    Retry
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h1 className="fw-bold mb-4">Admin Dashboard</h1>
            <p className="text-muted mb-4">Manage your restaurant's categories, menu items, and users</p>

            {/* Stats Cards */}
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

            {/* Quick Actions */}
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