import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';

function PaymentCancel() {
    const navigate = useNavigate();

    return (
        <Container className="py-5 text-center">
            <div className="display-1 text-danger mb-4">❌</div>
            <h2 className="fw-bold">Payment Cancelled</h2>
            <p className="text-muted">You cancelled the payment. You can try again.</p>
            <Button onClick={() => navigate('/cart')} variant="primary" className="rounded-pill px-4">
                Go Back to Cart
            </Button>
        </Container>
    );
}

export default PaymentCancel;