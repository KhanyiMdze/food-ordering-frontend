import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';

function PaymentSuccess() {
    const navigate = useNavigate();

    useEffect(() => {
        // Clear cart or show success
    }, []);

    return (
        <Container className="py-5 text-center">
            <div className="display-1 text-success mb-4">✅</div>
            <h2 className="fw-bold">Payment Successful!</h2>
            <p className="text-muted">Your order has been confirmed and will be processed.</p>
            <Button onClick={() => navigate('/orders')} variant="primary" className="rounded-pill px-4">
                View Orders
            </Button>
        </Container>
    );
}

export default PaymentSuccess;