import React from 'react';
import { Container, Row, Col, Card, Button, Table, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        getTotalItems,
        getTotalPrice,
        clearCart
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <Container className="py-5 text-center">
                <h2 className="fw-bold mb-4">Your Cart 🛒</h2>
                <div className="py-5">
                    <div className="display-1 mb-3">🛒</div>
                    <h3>Your cart is empty</h3>
                    <p className="text-muted">Browse our menu and add your favorite items!</p>
                    <Button as={Link} to="/menu" variant="primary" className="rounded-pill px-5">
                        Browse Menu
                    </Button>
                </div>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-4">Your Cart 🛒 ({getTotalItems()} items)</h2>

            <Row>
                <Col md={8}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body>
                            <Table responsive>
                                <thead>
                                <tr>
                                    <th>Item</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th>Action</th>
                                </tr>
                                </thead>
                                <tbody>
                                {cartItems.map(item => (
                                    <tr key={item.id}>
                                        <td>
                                            <img
                                                src={item.imageUrl || 'https://placehold.co/50x50/ff6b00/white?text=Food'}
                                                alt={item.name}
                                                style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                                                onError={(e) => {
                                                    e.target.src = 'https://placehold.co/50x50/ff6b00/white?text=' + item.name;
                                                }}
                                            />
                                        </td>
                                        <td className="fw-bold">{item.name}</td>
                                        <td>R{item.price}</td>
                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <Button
                                                    variant="outline-secondary"
                                                    size="sm"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                >
                                                    -
                                                </Button>
                                                <span className="fw-bold">{item.quantity}</span>
                                                <Button
                                                    variant="outline-secondary"
                                                    size="sm"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                        </td>
                                        <td className="fw-bold">R{(item.price * item.quantity).toFixed(2)}</td>
                                        <td>
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                Remove
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body>
                            <h5 className="fw-bold mb-3">Order Summary</h5>
                            <hr />
                            <div className="d-flex justify-content-between mb-2">
                                <span>Items ({getTotalItems()})</span>
                                <span>R{getTotalPrice().toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Delivery</span>
                                <span>R{getTotalPrice() > 50 ? 0 : 15.00}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between fw-bold fs-5">
                                <span>Total</span>
                                <span>
                                    R{(getTotalPrice() + (getTotalPrice() > 50 ? 0 : 15.00)).toFixed(2)}
                                </span>
                            </div>
                            <hr />
                            <Button
                                variant="primary"
                                className="w-100 rounded-pill py-2"
                                as={Link}
                                to="/checkout"
                            >
                                Proceed to Checkout
                            </Button>
                            <Button
                                variant="outline-danger"
                                className="w-100 mt-2"
                                size="sm"
                                onClick={clearCart}
                            >
                                Clear Cart
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default CartPage;