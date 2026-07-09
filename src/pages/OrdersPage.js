import React, { useEffect, useState } from 'react';
import { Container, Card, Table, Badge, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function OrdersPage() {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (!token) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, [navigate]);

    const fetchOrders = () => {
        setLoading(true);
        api.get('/api/orders')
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
                <p className="mt-3">Loading your orders...</p>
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

    if (orders.length === 0) {
        return (
            <Container className="py-5 text-center">
                <div className="display-1 mb-3">📦</div>
                <h2 className="fw-bold mb-3">No Orders Yet</h2>
                <p className="text-muted mb-4">You haven't placed any orders yet. Start browsing our menu!</p>
                <button className="btn btn-primary rounded-pill px-4" onClick={() => navigate('/menu')}>
                    Browse Menu
                </button>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-4">My Orders</h2>
            <p className="text-muted mb-4">View your order history and track your deliveries.</p>

            {orders.map(order => (
                <Card key={order.id} className="border-0 shadow-sm mb-4">
                    <Card.Body className="p-4">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <h6 className="fw-bold">Order #{order.id}</h6>
                                <small className="text-muted">
                                    {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                                </small>
                            </div>
                            <Badge bg={getStatusBadge(order.status)} pill className="px-3 py-2">
                                {order.status}
                            </Badge>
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
                        </div>
                    </Card.Body>
                </Card>
            ))}
        </Container>
    );
}

export default OrdersPage;