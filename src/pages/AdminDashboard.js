import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaChartBar, FaUtensils, FaUsers, FaList, FaPlus } from 'react-icons/fa';
import { FaClipboardList } from 'react-icons/fa';  // for orders
import api from '../services/api';

function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        categories: 0,
        menuItems: 0,
        users: 0,
        orders: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [sessionExpired, setSessionExpired] = useState(false);

    useEffect(() => {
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
                const [categoriesRes, menuRes, usersRes, ordersRes] = await Promise.all([
                    api.get('/api/categories'),
                    api.get('/api/menu?page=0&size=1'),
                    api.get('/api/admin/users'),
                    api.get('/api/admin/orders')
                ]);

                const categories = categoriesRes.data?.data || [];
                const menuItems = menuRes.data?.data?.totalElements || 0;
                const users = usersRes.data?.data || [];
                const orders = ordersRes.data?.data || [];

                setStats({
                    categories: categories.length,
                    menuItems: menuItems,
                    users: users.length,
                    orders: orders.length
                });
                setLoading(false);
            } catch (err) {
                console.error('Error fetching stats:', err);
                const status = err.response?.status;
                if (status === 401) {
                    setSessionExpired(true);
                    setError('Your session has expired. Please login again.');
                } else if (status === 403) {
                    setError('You do not have permission to access this page.');
                } else {
                    setError('Failed to load dashboard statistics.');
                }
                setLoading(false);
            }
        };

        fetchStats();
    }, [navigate]);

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
                <div className="display-1 text-danger mb-3">⏰</div>
                <h2 className="fw-bold">Session Expired</h2>
                <p className="text-muted">{error}</p>
                <Button variant="primary" onClick={handleSessionExpired} className="rounded-pill px-4">
                    Go to Login
                </Button>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5 text-center">
                <p className="text-danger">{error}</p>
                <Button variant="outline-primary" onClick={() => window.location.reload()} className="rounded-pill px-4">
                    Retry
                </Button>
            </Container>
        );
    }

    return (
        <>
            {/* Hero Header */}
            <div
                className="py-4 text-white"
                style={{
                    background: 'linear-gradient(135deg, #ff6b00, #ff8c00)',
                    marginBottom: '2rem'
                }}
            >
                <Container>
                    <h1 className="display-5 fw-bold d-flex align-items-center gap-3">
                        <FaChartBar /> Admin Dashboard
                    </h1>
                    <p className="lead mb-0">Manage your restaurant's categories, menu items, users, and orders</p>
                </Container>
            </div>

            <Container className="pb-5">
                {/* Stats Cards */}
                <Row className="g-4 mb-5">
                    <Col md={3}>
                        <Card className="text-center border-0 shadow-sm admin-card h-100">
                            <Card.Body className="py-4">
                                <div className="display-4 text-primary mb-2">
                                    <FaUtensils />
                                </div>
                                <h2 className="fw-bold">{stats.categories}</h2>
                                <p className="text-muted">Categories</p>
                                <Button as={Link} to="/admin/categories" variant="outline-primary" size="sm" className="rounded-pill px-3">
                                    Manage
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="text-center border-0 shadow-sm admin-card h-100">
                            <Card.Body className="py-4">
                                <div className="display-4 text-success mb-2">
                                    <FaUtensils style={{ transform: 'rotate(45deg)' }} />
                                </div>
                                <h2 className="fw-bold">{stats.menuItems}</h2>
                                <p className="text-muted">Menu Items</p>
                                <Button as={Link} to="/admin/menu" variant="outline-success" size="sm" className="rounded-pill px-3">
                                    Manage
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="text-center border-0 shadow-sm admin-card h-100">
                            <Card.Body className="py-4">
                                <div className="display-4 text-warning mb-2">
                                    <FaUsers />
                                </div>
                                <h2 className="fw-bold">{stats.users}</h2>
                                <p className="text-muted">Registered Users</p>
                                <Button as={Link} to="/admin/users" variant="outline-warning" size="sm" className="rounded-pill px-3">
                                    Manage
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="text-center border-0 shadow-sm admin-card h-100">
                            <Card.Body className="py-4">
                                <div className="display-4 text-info mb-2">
                                    <FaClipboardList />
                                </div>
                                <h2 className="fw-bold">{stats.orders}</h2>
                                <p className="text-muted">Total Orders</p>
                                <Button as={Link} to="/admin/orders" variant="outline-info" size="sm" className="rounded-pill px-3">
                                    Manage
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Quick Actions */}
                <h3 className="fw-bold mb-3 d-flex align-items-center gap-2">
                    <FaList /> Quick Actions
                </h3>
                <Row className="g-3">
                    <Col md={3}>
                        <Button as={Link} to="/admin/categories/add" variant="primary" className="w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                            <FaPlus /> Add Category
                        </Button>
                    </Col>
                    <Col md={3}>
                        <Button as={Link} to="/admin/menu/add" variant="success" className="w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                            <FaPlus /> Add Menu Item
                        </Button>
                    </Col>
                </Row>
            </Container>
        </>
    );
}

export default AdminDashboard;