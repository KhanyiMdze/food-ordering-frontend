import React, { useEffect, useState } from 'react';
import { Container, Card, Table, Badge, Spinner, Alert, Button, Dropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function AdminOrders() {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const userRoles = JSON.parse(localStorage.getItem('userRoles') || '[]');
        if (!userRoles.includes('ADMIN')) {
            navigate('/');
            return;
        }
        fetchOrders();
    }, [navigate]);

    const fetchOrders = () => {
        setLoading(true);
        api.get('/api/admin/orders')
            .then(res => {
                setOrders(res.data.data || []);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching orders:', err);
                setError('Failed to load orders');
                setLoading(false);
            });
    };

    const updateStatus = async (orderId, status) => {
        setUpdating(true);
        try {
            await api.patch(`/api/admin/orders/${orderId}/status?status=${status}`);
            fetchOrders();
        } catch (err) {
            alert('Failed to update order status');
        } finally {
            setUpdating(false);
        }
    };

    const getStatusBadge = (status) => {
        const colors = {
            'PENDING': 'warning',
            'CONFIRMED': 'info',
            'PREPARING': 'primary',
            'OUT_FOR_DELIVERY': 'info',
            'DELIVERED': 'success',
            'CANCELLED': 'danger'
        };
        return colors[status] || 'secondary';
    };

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Loading orders...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5">
                <Alert variant="danger">{error}</Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-4">All Orders</h2>
            <p className="text-muted mb-4">Manage all customer orders and update their status.</p>

            {orders.length === 0 ? (
                <Card className="border-0 shadow-sm text-center py-5">
                    <Card.Body>
                        <div className="display-1 mb-3">📦</div>
                        <h5>No orders placed yet</h5>
                        <p className="text-muted">Orders will appear here once customers place them.</p>
                    </Card.Body>
                </Card>
            ) : (
                orders.map(order => (
                    <Card key={order.id} className="border-0 shadow-sm mb-4">
                        <Card.Body className="p-4">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <div>
                                    <h6 className="fw-bold">Order #{order.id}</h6>
                                    <small className="text-muted">
                                        <strong>{order.userName}</strong> ({order.userEmail})
                                    </small>
                                    <br />
                                    <small className="text-muted">
                                        {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                                    </small>
                                    <br />
                                    <small className="text-muted">
                                        📍 {order.deliveryAddress}
                                    </small>
                                </div>
                                <div>
                                    <Badge bg={getStatusBadge(order.status)} pill className="px-3 py-2 me-2">
                                        {order.status}
                                    </Badge>
                                    <Dropdown>
                                        <Dropdown.Toggle variant="outline-secondary" size="sm">
                                            Update Status
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            {['PENDING', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'].map(status => (
                                                <Dropdown.Item
                                                    key={status}
                                                    onClick={() => updateStatus(order.id, status)}
                                                    disabled={status === order.status || updating}
                                                >
                                                    {status}
                                                </Dropdown.Item>
                                            ))}
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </div>

                            <Table responsive size="sm" className="mb-2">
                                <thead>
                                <tr>
                                    <th>Item</th>
                                    <th>Qty</th>
                                    <th>Price</th>
                                    <th>Total</th>
                                </tr>
                                </thead>
                                <tbody>
                                {order.items?.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.menuName}</td>
                                        <td>{item.quantity}</td>
                                        <td>R{item.price}</td>
                                        <td>R{(item.price * item.quantity).toFixed(2)}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </Table>

                            <div className="text-end mt-2 pt-2 border-top">
                                <div><small>Subtotal: R{order.subtotal}</small></div>
                                <div><small>Delivery: R{order.deliveryFee}</small></div>
                                <h6 className="fw-bold mt-1">Total: R{order.total}</h6>
                                <small className="text-muted">💳 {order.paymentMethod}</small>
                            </div>
                        </Card.Body>
                    </Card>
                ))
            )}
        </Container>
    );
}

export default AdminOrders;