import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <Container className="text-center py-5">
            <h1 className="display-1 fw-bold text-muted">404</h1>
            <h2 className="mb-4">Page Not Found</h2>
            <p className="text-muted mb-4">
                Oops! The page you're looking for doesn't exist.
            </p>
            <Button as={Link} to="/" variant="primary" className="rounded-pill px-4">
                Go Home
            </Button>
        </Container>
    );
}

export default NotFoundPage;