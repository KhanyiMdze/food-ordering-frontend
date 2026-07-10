import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';   // ✅ Add this import

function CheckoutPage() {
    const navigate = useNavigate();
    const { cartItems, getTotalPrice, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Form state – added 'address'
    const [formData, setFormData] = useState({
        cardNumber: '',
        expiry: '',
        cvv: '',
        cardholderName: '',
        email: '',
        address: ''   // ✅ Add delivery address field
    });

    // Check if cart is empty
    if (cartItems.length === 0) {
        return (
            <Container className="py-5 text-center">
                <h2 className="fw-bold mb-4">Your Cart is Empty</h2>
                <p className="text-muted">Add some delicious items before checking out.</p>
                <Button onClick={() => navigate('/menu')} variant="primary" className="rounded-pill px-4">
                    Browse Menu
                </Button>
            </Container>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 1. Get current user email from localStorage
            const userEmail = localStorage.getItem('userEmail') || formData.email;

            // 2. Create the order first
            const orderResponse = await api.post('/api/orders', {
                deliveryAddress: formData.address,
                paymentMethod: 'Card',
                items: cartItems.map(item => ({
                    menuId: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            });

            const order = orderResponse.data.data;
            const total = getTotalPrice() + (getTotalPrice() > 50 ? 0 : 15);

            // 3. Initiate payment with PayFast
            const paymentResponse = await api.post('/api/payment/initiate', {
                orderId: order.id,
                amount: total,
                itemName: `FoodOrder #${order.id}`,
                email: userEmail || formData.email
            });

            // 4. Redirect to PayFast
            window.location.href = paymentResponse.data.redirectUrl;

        } catch (err) {
            console.error('Payment error:', err);
            setError(err.response?.data?.message || 'Payment initiation failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const deliveryFee = getTotalPrice() > 50 ? 0 : 15;
    const total = getTotalPrice() + deliveryFee;

    if (success) {
        return (
            <Container className="py-5 text-center">
                <div className="display-1 text-success mb-4">✅</div>
                <h2 className="fw-bold mb-3">Order Placed Successfully!</h2>
                <p className="text-muted mb-4">Thank you for your order. We'll start preparing it right away.</p>
                <Button onClick={() => navigate('/orders')} variant="primary" className="rounded-pill px-4">
                    View My Orders
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-4">Checkout</h2>
            <Row>
                <Col md={7}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold mb-3">Delivery Details</h5>
                            {error && <Alert variant="danger">{error}</Alert>}
                            <Form onSubmit={handleSubmit}>
                                {/* ✅ Delivery Address Field */}
                                <Form.Group className="mb-3">
                                    <Form.Label>Delivery Address *</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="123 Main St, City, 1234"
                                        required
                                    />
                                </Form.Group>

                                <h5 className="fw-bold mt-4 mb-3">Payment Details</h5>
                                <Form.Group className="mb-3">
                                    <Form.Label>Cardholder Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="cardholderName"
                                        value={formData.cardholderName}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Card Number</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="cardNumber"
                                        value={formData.cardNumber}
                                        onChange={handleChange}
                                        placeholder="1234 5678 9012 3456"
                                        required
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Expiry Date</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="expiry"
                                                value={formData.expiry}
                                                onChange={handleChange}
                                                placeholder="MM/YY"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>CVV</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="cvv"
                                                value={formData.cvv}
                                                onChange={handleChange}
                                                placeholder="123"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email (for confirmation)</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        required
                                    />
                                </Form.Group>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-100 rounded-pill py-2"
                                    disabled={loading}
                                >
                                    {loading ? 'Processing...' : 'Pay Now'}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={5}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold mb-3">Order Summary</h5>
                            <hr />
                            {cartItems.map(item => (
                                <div key={item.id} className="d-flex justify-content-between mb-2">
                                    <span>{item.name} × {item.quantity}</span>
                                    <span>R{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                            <hr />
                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal</span>
                                <span>R{getTotalPrice().toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Delivery</span>
                                <span>R{deliveryFee.toFixed(2)}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between fw-bold fs-5">
                                <span>Total</span>
                                <span>R{total.toFixed(2)}</span>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default CheckoutPage;