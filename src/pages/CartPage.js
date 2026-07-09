import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

function CartPage() {
    return (
        <Container className="py-5">
            <h1 className="fw-bold">Your Cart 🛒</h1>
            <p className="text-muted">Review your items and proceed to checkout</p>

            <Row>
                <Col md={8}>
                    {/* Cart items will go here */}
                    <div className="text-center py-5">
                        <p className="text-muted">Your cart is empty</p>
                        <Button variant="primary">Start Shopping</Button>
                    </div>
                </Col>
                <Col md={4}>
                    <div className="card p-3 shadow-sm">
                        <h5 className="fw-bold">Order Summary</h5>
                        <hr />
                        <p className="d-flex justify-content-between">
                            <span>Subtotal</span>
                            <span>R0.00</span>
                        </p>
                        <p className="d-flex justify-content-between">
                            <span>Delivery</span>
                            <span>R0.00</span>
                        </p>
                        <hr />
                        <p className="d-flex justify-content-between fw-bold">
                            <span>Total</span>
                            <span>R0.00</span>
                        </p>
                        <Button variant="primary" className="w-100" disabled>
                            Proceed to Checkout
                        </Button>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default CartPage;