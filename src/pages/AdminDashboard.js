import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Table } from 'react-bootstrap';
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

        // Fetch dashboard stats
        Promise.all([
            api.get('/api/categories'),
            api.get('/api/menu?page=0&size=1')
        ])
            .then(([categoriesRes, menuRes]) => {
                setStats({
                    categories: categoriesRes.data.data?.length || 0,
                    menuItems: menuRes.data.data?.totalElements || 0,
                    users: 0 // We'll add user count later
                });
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching stats:', err);
                setLoading(false);
            });
    }, [navigate]);

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <p>Loading dashboard...</p>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h1 className="fw-bold mb-4">Admin Dashboard</h1>
            <p className="text-muted mb-4">Manage your restaurant's categories, menu items, and orders</p>

            {/* Stats Cards */}
            <Row className="g-4 mb-5">
                <Col md={4}>
                    <Card className="text-center border-0 shadow-sm">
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
                    <Card className="text-center border-0 shadow-sm">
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
                    <Card className="text-center border-0 shadow-sm">
                        <Card.Body className="py-4">
                            <div className="display-4 text-warning">👥</div>
                            <h2 className="fw-bold">{stats.users}</h2>
                            <p className="text-muted">Registered Users</p>
                            <Button variant="outline-warning" size="sm" disabled>
                                Coming Soon
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Quick Links */}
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